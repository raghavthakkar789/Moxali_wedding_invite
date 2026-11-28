const clamp = value => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));

/** Progress over either a sticky chapter or a natural viewport crossing. */
export function sceneProgress({ top, height, viewport, pinned = false }) {
  if (!Number.isFinite(top) || !Number.isFinite(height) || !Number.isFinite(viewport)) return 0;
  if (pinned && height > viewport) return clamp(-top / (height - viewport));
  return clamp((viewport - top) / Math.max(1, height + viewport));
}

/** Pure, reversible layer choreography. Scroll input is never intercepted. */
export function motionFrame(progress, { mobile = false, reduced = false, direction = 1, dance = false } = {}) {
  const p = clamp(progress);
  const strength = reduced ? 0 : mobile ? 0.42 : 1;
  const centred = p - 0.5;
  const frame = {
    backgroundX: centred * -42 * strength * direction,
    backgroundY: centred * 76 * strength,
    backgroundScale: reduced ? 1 : 1.1 + p * 0.055,
    characterX: centred * -92 * strength * direction,
    characterY: centred * -86 * strength,
    characterScale: reduced ? 1 : 0.96 + p * (mobile ? 0.05 : 0.08),
    characterRotate: centred * (dance ? 4.4 : 1.3) * strength * direction,
    foregroundX: centred * -145 * strength * direction,
    foregroundY: centred * -230 * strength,
    copyY: centred * -36 * strength,
    itemY: centred * -48 * strength,
    lightX: centred * 32 * strength
  };
  return Object.fromEntries(Object.entries(frame).map(([key, value]) => [key, Object.is(value, -0) ? 0 : value]));
}
