import {initHouseJourney} from './house-journey.mjs';
import {setupEventWardrobe} from './event-wardrobe.mjs';
import {refineKeepsakeDesign} from './keepsake-design.mjs';
import {photoMarkup} from './couple-photos.mjs';
import {designGuestExperience} from './guest-design.mjs';
import {prepareInvitation} from './refinement.mjs';
import {initGuestFeatures,initSelfie} from './guest-features.mjs';
import { initEnglishInvitation } from './english-invitation.mjs';
import { events, gallery, blessings } from './content.mjs';
import { initPalaceInvitation } from './palace-invitation.mjs';
import { posterFor } from './film-manifest.mjs';

const asset = name => posterFor(name);
const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

// These fixed details deliberately contain no guessed year, time or map destination.
document.querySelector('#schedule').innerHTML = events.map((event, index) => `
  <article class="schedule-item reveal"><span class="schedule-flower" aria-hidden="true">${String(index+1).padStart(2,'0')}</span><h3>${event.title}</h3><p class="schedule-date" lang="en">${event.date}</p><p class="schedule-meta">${event.period} · <span lang="en">${event.venue}</span></p></article>`).join('');

document.querySelector('#event-sections').innerHTML = events.map((event, index) => `
  <section class="split event-section ${event.color}" id="${event.id}" data-scene="${String(index + 9).padStart(2, '0')}" aria-labelledby="${event.id}-title">
    <div class="scene-art ${event.cropped ? 'clipped-art' : ''}" aria-hidden="true"><img src="${asset(event.image)}" loading="lazy" decoding="async" width="1536" height="1024" alt=""></div>
    <div class="scene-copy reveal"><span class="eyebrow">ઉજવણી / ${['૦૧','૦૨','૦૩','૦૪'][index]}</span><h2 id="${event.id}-title">${event.title}</h2><p class="event-subtitle">${event.subtitle}</p><p class="event-description">${event.description}</p>
      <div class="event-meta"><div><strong lang="en">${event.date}</strong><small>${event.period}</small></div><div><strong lang="en">${event.venue}</strong><small>ઉજવણીનું સ્થળ</small></div></div>
      <details class="dress-code"><summary>પહેરવેશ માટે સૂચન</summary><p><b>સ્ત્રીઓ:</b> ${event.her}</p><p><b>પુરુષો:</b> ${event.him}</p></details>
      <div class="event-actions"><button class="button primary" type="button" data-demo="map">સ્થળ જુઓ <span aria-hidden="true">↗</span></button><button class="button secondary" type="button" data-demo="calendar">કૅલેન્ડરમાં ઉમેરો <span aria-hidden="true">＋</span></button></div>
    </div>
  </section>`).join('');

document.querySelector('#gallery-grid').innerHTML = gallery.map((image, index) => `
  <button type="button" class="gallery-card reveal" data-gallery-index="${index}" aria-label="તસવીર ખોલો: ${image.title}"><span class="gallery-picture clipped-art">${photoMarkup(image)}<span class="gallery-open" aria-hidden="true">↗</span></span><span class="gallery-title">${image.title}</span><span class="gallery-caption">${image.caption}</span></button>`).join('');

document.querySelector('#blessing-grid').innerHTML = blessings.map(blessing => `
  <article class="blessing-card reveal"><span class="quote" aria-hidden="true">“</span><blockquote>${escapeHTML(blessing.text)}</blockquote><div class="blessing-author"><span class="blessing-initial" aria-hidden="true">${escapeHTML(blessing.initial)}</span><span>${escapeHTML(blessing.name)}</span></div></article>`).join('');

prepareInvitation();
designGuestExperience();
refineKeepsakeDesign();
// Share the approved, isolated wedding monogram across the invitation stationery.
for (const mark of document.querySelectorAll('.seal-emblem,.holder-wax,.envelope-seal')) {
 const logo = document.createElement('img');
 logo.src = 'assets/wedding-emblem.png';
 logo.alt = '';
 logo.className = 'wedding-logo';
 logo.width = 1536; logo.height = 1024;
 mark.replaceChildren(logo);
}
const closingEmblem = document.createElement('img');
closingEmblem.src = 'assets/wedding-emblem.png';
closingEmblem.alt = 'Moxali and Meet wedding emblem with peacock, swing and traditional motifs';
closingEmblem.className = 'closing-wedding-emblem';
closingEmblem.width = 1536; closingEmblem.height = 1024;
document.querySelector('#closing .scene-copy').prepend(closingEmblem);
setupEventWardrobe();
const invitationExperience = {openInvitation:()=>window.__palaceInvitation?.openInvitation()};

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
openButton.addEventListener('click', async () => {
  openButton.disabled = true;
  // Start inside the opening tap so phone browsers retain the audio permission gesture.
  const weddingSong=document.querySelector('#background-music');
  weddingSong.play().catch(()=>setMusicUI(false));
  try { await invitationExperience.openInvitation(); }
  finally { openButton.disabled = false; }
});

let toastTimer;
const showToast = text => {
  const toast = document.querySelector('#toast');
  clearTimeout(toastTimer);
  toast.textContent = text;
  toast.classList.add('is-shown');
  toastTimer = setTimeout(() => toast.classList.remove('is-shown'), 5000);
};
const galleryDialog = document.querySelector('#gallery-dialog');
let previousFocus = null;
const openDialog = dialog => {
  previousFocus = document.activeElement;
  dialog.showModal();
  document.body.classList.add('dialog-open');
};
const closeDialog = dialog => dialog.close();
for (const dialog of [galleryDialog]) {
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
  imageElement.innerHTML = photoMarkup(image,{fit:'meet'});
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

const audio = document.querySelector('#background-music');
const musicToggle = document.querySelector('#music-toggle');
const setMusicUI = playing => {
  musicToggle.setAttribute('aria-pressed', String(playing));
  const en=document.documentElement.dataset.language==='en';musicToggle.setAttribute('aria-label',en?(playing?'Mute music':'Play music'):(playing?'સંગીત બંધ કરો':'સંગીત ચાલુ કરો'));
  const label=musicToggle.querySelector('.music-label'),text=en?(playing?'Mute music':'Music'):(playing?'સંગીત બંધ કરો':'સંગીત');if(label.textContent!==text)label.textContent=text;
};
audio.volume = 0.38;
musicToggle.title = 'Ishq Hai';
musicToggle.addEventListener('click', async () => {
  if (!audio.paused) { audio.pause(); return; }
  try { await audio.play(); }
  catch { setMusicUI(false); showToast('સંગીત શરૂ થઈ શક્યું નથી. કૃપા કરીને ફરી પ્રયાસ કરો.'); }
});
audio.addEventListener('play', () => setMusicUI(true));
audio.addEventListener('pause', () => setMusicUI(false));
audio.addEventListener('error', () => setMusicUI(false));

document.addEventListener('invitation-language',()=>setMusicUI(!audio.paused));
initGuestFeatures();
initSelfie();
initEnglishInvitation();
initPalaceInvitation({continuousHouse:true});
initHouseJourney();
