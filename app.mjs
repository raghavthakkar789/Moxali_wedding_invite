import { events, gallery, blessings } from './content.mjs';
import { initScrollStory } from './scroll-story.mjs';

const asset = name => `assets/images/${name}.webp`;
const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

// These fixed details deliberately contain no guessed year, time or map destination.
document.querySelector('#schedule').innerHTML = events.map((event, index) => `
  <article class="schedule-item reveal"><span class="schedule-flower" aria-hidden="true">${['❧','♫','✳','❦'][index]}</span><h3>${event.title}</h3><p class="schedule-date" lang="en">${event.date}</p><p class="schedule-meta">${event.period} · <span lang="en">${event.venue}</span></p></article>`).join('');

document.querySelector('#event-sections').innerHTML = events.map((event, index) => `
  <section class="split event-section ${event.color}" id="${event.id}" data-scene="${String(index + 9).padStart(2, '0')}" aria-labelledby="${event.id}-title">
    <div class="scene-art ${event.cropped ? 'clipped-art' : ''}" aria-hidden="true"><img src="${asset(event.image)}" loading="lazy" decoding="async" width="1536" height="1024" alt=""></div>
    <div class="scene-copy reveal"><span class="eyebrow">ઉજવણી / ${['૦૧','૦૨','૦૩','૦૪'][index]}</span><h2 id="${event.id}-title">${event.title}</h2><p class="event-subtitle">${event.subtitle}</p><p class="event-description">${event.description}</p>
      <div class="event-meta"><div><strong lang="en">${event.date}</strong><small>${event.period}</small></div><div><strong lang="en">${event.venue}</strong><small>ઉજવણીનું સ્થળ</small></div></div>
      <details class="dress-code" open><summary>પહેરવેશ માટે સૂચન</summary><p><b>સ્ત્રીઓ:</b> ${event.her}</p><p><b>પુરુષો:</b> ${event.him}</p></details>
      <div class="event-actions"><button class="button primary" type="button" data-demo="map">સ્થળ જુઓ <span aria-hidden="true">↗</span></button><button class="button secondary" type="button" data-demo="calendar">કૅલેન્ડરમાં ઉમેરો <span aria-hidden="true">＋</span></button></div>
    </div>
  </section>`).join('');

document.querySelector('#gallery-grid').innerHTML = gallery.map((image, index) => `
  <button type="button" class="gallery-card reveal" data-gallery-index="${index}" aria-label="તસવીર ખોલો: ${image.title}"><span class="gallery-picture clipped-art"><img src="${asset(image.image)}" alt="${image.caption}" width="1586" height="992" loading="lazy" decoding="async"><span class="gallery-open" aria-hidden="true">↗</span></span><span class="gallery-title">${image.title}</span><span class="gallery-caption">${image.caption}</span></button>`).join('');

document.querySelector('#blessing-grid').innerHTML = blessings.map(blessing => `
  <article class="blessing-card reveal"><span class="quote" aria-hidden="true">“</span><blockquote>${escapeHTML(blessing.text)}</blockquote><div class="blessing-author"><span class="blessing-initial" aria-hidden="true">${escapeHTML(blessing.initial)}</span><span>${escapeHTML(blessing.name)}</span></div></article>`).join('');

initScrollStory();

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('enhanced');
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.08, rootMargin: '0px 0px 30px 0px' });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
}

const openButton = document.querySelector('#open-invitation');
openButton.addEventListener('click', () => {
  openButton.disabled = true;
  document.querySelector('#invitation').classList.add('is-opening');
  window.setTimeout(() => {
    const destination = document.querySelector('#couple');
    destination.scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth', block: 'start' });
    destination.setAttribute('tabindex', '-1');
    destination.focus({ preventScroll: true });
    document.querySelector('#invitation').classList.remove('is-opening');
    openButton.disabled = false;
  }, reducedMotion.matches ? 0 : 1450);
});

let toastTimer;
const showToast = text => {
  const toast = document.querySelector('#toast');
  clearTimeout(toastTimer);
  toast.textContent = text;
  toast.classList.add('is-shown');
  toastTimer = setTimeout(() => toast.classList.remove('is-shown'), 5000);
};
document.addEventListener('click', event => {
  const button = event.target.closest('[data-demo]');
  if (!button) return;
  showToast(button.dataset.demo === 'map'
    ? 'આ નમૂનામાં નકશો માત્ર પ્રદર્શન માટે છે. સંપૂર્ણ આમંત્રણમાં સ્થળ ખુલશે.'
    : 'આ નમૂનામાં કૅલેન્ડર માત્ર પ્રદર્શન માટે છે. સંપૂર્ણ આમંત્રણમાં તારીખ ઉમેરી શકાશે.');
});

const galleryDialog = document.querySelector('#gallery-dialog');
const blessingDialog = document.querySelector('#blessing-dialog');
let previousFocus = null;
const openDialog = dialog => {
  previousFocus = document.activeElement;
  dialog.showModal();
  document.body.classList.add('dialog-open');
};
const closeDialog = dialog => dialog.close();
for (const dialog of [galleryDialog, blessingDialog]) {
  dialog.addEventListener('close', () => {
    document.body.classList.remove('dialog-open');
    previousFocus?.focus({ preventScroll: true });
  });
  dialog.addEventListener('click', event => {
    if (event.target.closest('[data-close-dialog]')) closeDialog(dialog);
    if (event.target === dialog) {
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) closeDialog(dialog);
    }
  });
}

let galleryIndex = 0;
function setGallery(index) {
  galleryIndex = (index + gallery.length) % gallery.length;
  const image = gallery[galleryIndex];
  const imageElement = document.querySelector('#gallery-image');
  imageElement.src = asset(image.image);
  imageElement.alt = image.caption;
  document.querySelector('#gallery-caption').textContent = image.title;
  document.querySelector('#gallery-description').textContent = image.caption;
}
document.querySelector('#gallery-grid').addEventListener('click', event => {
  const card = event.target.closest('[data-gallery-index]');
  if (!card) return;
  setGallery(Number(card.dataset.galleryIndex));
  openDialog(galleryDialog);
});
document.querySelector('#gallery-prev').addEventListener('click', () => setGallery(galleryIndex - 1));
document.querySelector('#gallery-next').addEventListener('click', () => setGallery(galleryIndex + 1));
galleryDialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    setGallery(galleryIndex + (event.key === 'ArrowRight' ? 1 : -1));
  }
});

const blessingForm = document.querySelector('#blessing-form');
document.querySelector('#write-blessing').addEventListener('click', () => {
  blessingForm.reset();
  blessingForm.hidden = false;
  document.querySelector('#blessing-success').hidden = true;
  openDialog(blessingDialog);
  document.querySelector('#guest-name').focus();
});
blessingForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!blessingForm.reportValidity()) return;
  // Intentionally a visual simulation: do not save, transmit or add guest input to the page.
  blessingForm.hidden = true;
  document.querySelector('#blessing-success').hidden = false;
  document.querySelector('#blessing-success button').focus();
});

const audio = document.querySelector('#background-music');
const musicToggle = document.querySelector('#music-toggle');
const setMusicUI = playing => {
  musicToggle.setAttribute('aria-pressed', String(playing));
  musicToggle.setAttribute('aria-label', playing ? 'સંગીત બંધ કરો' : 'સંગીત ચાલુ કરો');
  musicToggle.querySelector('.music-label').textContent = playing ? 'સંગીત બંધ કરો' : 'સંગીત';
};
audio.volume = 0.32;
musicToggle.addEventListener('click', async () => {
  if (!audio.paused) { audio.pause(); return; }
  try { await audio.play(); }
  catch { setMusicUI(false); showToast('સંગીત શરૂ થઈ શક્યું નથી. કૃપા કરીને ફરી પ્રયાસ કરો.'); }
});
audio.addEventListener('play', () => setMusicUI(true));
audio.addEventListener('pause', () => setMusicUI(false));
audio.addEventListener('error', () => setMusicUI(false));
