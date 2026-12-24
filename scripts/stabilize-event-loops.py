"""Rebuild living ceremony holds from existing footage only.
Rebuild dependency: numpy and opencv-python-headless; serving needs neither.
"""
import argparse
import json
import math
import os
from pathlib import Path
import re
import subprocess
import cv2
import numpy as np

cv2.setNumThreads(2)
FPS = 24
LOOP_SECONDS = 4


def encoder(path, width, height):
    return subprocess.Popen([
        'ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-threads', '2',
        '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{width}x{height}',
        '-r', str(FPS), '-i', '-', '-an', '-c:v', 'libx264', '-preset', 'fast',
        '-crf', '22', '-g', str(FPS), '-pix_fmt', 'yuv420p', '-threads', '2',
        '-movflags', '+faststart', str(path)
    ], stdin=subprocess.PIPE, stderr=subprocess.PIPE)


def smooth_camera(frames):
    """Track static upper architecture, excluding the ceremony below it.
    A smooth similarity curve avoids per-frame feature-tracker corrections.
    """
    height, width = frames[0].shape[:2]
    rw, rh = 360, round(height * 360 / width)
    small = [cv2.cvtColor(cv2.resize(f, (rw, rh)), cv2.COLOR_BGR2GRAY) for f in frames]
    mask = np.zeros((rh, rw), np.uint8)
    mask[:int(rh * .29), :] = 255
    mask[:int(rh * .9), :int(rw * .07)] = 255
    mask[:int(rh * .9), int(rw * .93):] = 255
    points = cv2.goodFeaturesToTrack(small[0], 280, .008, 7, mask=mask)
    samples = np.zeros((len(frames), 4), np.float64)
    counts = [0] * len(frames)
    if points is not None:
        for i in range(1, len(frames)):
            tracked, status, error = cv2.calcOpticalFlowPyrLK(
                small[0], small[i], points, None,
                winSize=(31, 31), maxLevel=3,
                criteria=(cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_COUNT, 40, .005))
            good = (status[:, 0] == 1) & (error[:, 0] < 28)
            if np.count_nonzero(good) < 8:
                continue
            matrix, inliers = cv2.estimateAffinePartial2D(
                points[good], tracked[good], method=cv2.RANSAC,
                ransacReprojThreshold=1.5, maxIters=3000, confidence=.995)
            if matrix is None or inliers is None:
                continue
            counts[i] = int(inliers.sum())
            samples[i] = [matrix[0, 0] - 1, matrix[1, 0], matrix[0, 2], matrix[1, 2]]
    t = np.linspace(0, 1, len(frames))
    design = np.column_stack([t, t*t])
    valid = np.array(counts) >= 8
    valid[0] = True
    weights = np.sqrt(np.maximum(np.array(counts), 1))
    if np.count_nonzero(valid) >= 3:
        coefficients = np.linalg.lstsq(design[valid] * weights[valid, None],
                                       samples[valid] * weights[valid, None], rcond=None)[0]
        curve = design @ coefficients
    else:
        curve = np.zeros_like(samples)
    stable = []
    for image, (a, b, x, y) in zip(frames, curve):
        matrix = np.array([[1+a, -b, x * width/rw],
                           [b, 1+a, y * height/rh]], np.float64)
        stable.append(cv2.warpAffine(image, cv2.invertAffineTransform(matrix),
                                    (width, height), flags=cv2.INTER_LINEAR,
                                    borderMode=cv2.BORDER_REFLECT_101))
    return stable, {'tracked_static_features_min': min((n for n in counts[1:] if n), default=0),
                    'source_camera_scale_change': float(curve[-1, 0]),
                    'camera_translation_px': [float(curve[-1, 2] * width/rw),
                                               float(curve[-1, 3] * height/rh)]}


def motion_mask(event, width, height):
    # Leave the room's architecture fixed. Feather only the native ceremony area.
    regions = {
        'mandva': [(.02, .39, .97, .99)],
        'sangeet': [(.03, .30, .97, .94)],
        'carnival': [(.02, .30, .98, .99)],
        'wedding': [(.03, .40, .97, .99)],
    }
    mask = np.zeros((height, width), np.float32)
    for x1, y1, x2, y2 in regions[event]:
        mask[int(y1*height):int(y2*height), int(x1*width):int(x2*width)] = 1
    return cv2.GaussianBlur(mask, (0, 0), width * .013)[..., None]


def rebuild(source, segment, output):
    event = segment['id']
    if event not in ('mandva', 'sangeet', 'carnival', 'wedding'):
        raise ValueError('Unknown ceremony')
    capture = cv2.VideoCapture(str(source))
    if not capture.isOpened():
        raise RuntimeError('Could not open existing camera film')
    source_fps = capture.get(cv2.CAP_PROP_FPS)
    first = math.floor(float(segment['start']) * source_fps + 1e-6)
    last = math.floor(float(segment['end']) * source_fps + 1e-6)
    if last <= first:
        raise ValueError('Empty ceremony excerpt')
    capture.set(cv2.CAP_PROP_POS_FRAMES, first)
    frames = []
    for _ in range(last-first+1):
        ok, frame = capture.read()
        if not ok:
            raise RuntimeError('The ceremony exceeds available footage')
        frames.append(frame)
    capture.release()
    stable, metrics = smooth_camera(frames)
    height, width = frames[0].shape[:2]
    alpha = motion_mask(event, width, height)
    plate = frames[0].astype(np.float32)
    # The first and last source composition are preserved at the repeat point.
    rendered = [np.clip(plate * (1-alpha) + f.astype(np.float32) * alpha,
                        0, 255).astype(np.uint8) for f in stable]
    desktop = output / f'integrated-{event}.mp4'
    mobile = output / f'integrated-{event}-mobile.mp4'
    processes = [encoder(desktop, width, height), encoder(mobile, 720, 1280)]
    try:
        for n in range(FPS * LOOP_SECONDS):
            # Zero velocity at both turns eliminates the old abrupt reversal.
            phase = (1 - math.cos(2*math.pi*n/(FPS*LOOP_SECONDS))) / 2
            position = phase * (len(rendered)-1)
            lo = int(position)
            hi = min(lo+1, len(rendered)-1)
            image = cv2.addWeighted(rendered[lo], 1-(position-lo), rendered[hi], position-lo, 0)
            processes[0].stdin.write(image.tobytes())
            processes[1].stdin.write(cv2.resize(image, (720, 1280), interpolation=cv2.INTER_AREA).tobytes())
        for process in processes:
            process.stdin.close()
        for process in processes:
            error = process.stderr.read().decode()
            if process.wait() != 0:
                raise RuntimeError(error)
    finally:
        for process in processes:
            if process.poll() is None:
                process.kill()
    print(json.dumps({'event': event, 'duration': LOOP_SECONDS, 'source_frames': len(frames), **metrics}), flush=True)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('source', type=Path)
    parser.add_argument('segments', type=Path)
    parser.add_argument('--output', type=Path, required=True)
    args = parser.parse_args()
    data = json.loads(args.segments.read_text())
    segments = data['viewing_segments'] if isinstance(data, dict) else data
    args.output.mkdir(parents=True, exist_ok=True)
    for segment in segments:
        rebuild(args.source, segment, args.output)


if __name__ == '__main__':
    main()
