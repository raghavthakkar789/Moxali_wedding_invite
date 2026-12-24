import {createGuestControls} from './guest-controls.mjs';
import {initHouseJourney} from './house-journey.mjs';
import {initGuestFeatures,initSelfie} from './guest-features.mjs';
import {initEnglishInvitation} from './english-invitation.mjs';
import {initPalaceInvitation} from './palace-invitation.mjs';
import {photoMarkup} from './couple-photos.mjs';
import {gallery} from './content.mjs';

createGuestControls();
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
initPalaceInvitation();
initHouseJourney();
