import {gallery} from './content.mjs';
import {weddingConfig,mapsUrl} from './event-config.mjs';
import {photoMarkup,couplePhotos} from './couple-photos.mjs';
import {translations} from './translations.mjs';
const en=s=>translations[s]||s;
const flower=`<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width=".8">${Array.from({length:8},(_,i)=>`<ellipse cx="50" cy="34" rx="9" ry="25" transform="rotate(${i*45} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="8"/></g></svg>`;
const heading=(no,kicker,title,description='')=>`<div class="pc-heading"><span class="pc-index">${no} / ${kicker}</span><h2>${title}</h2>${description?`<p>${description}</p>`:''}</div>`;
export function initPalaceInvitation(){
 const html=document.documentElement;html.classList.add('palace-edition');
 // Move already-wired guest controls into the live layout without recreating listeners.
 const music=document.querySelector('#music-toggle');
 const form=document.querySelector('#wishes-form'),fields=['wish-name','wish-relation','wish-message'].map(id=>document.getElementById(id));
 const notes=document.querySelector('#blessing-grid').parentElement,pauseNotes=document.querySelector('#pause-notes');
 const photoWindow=document.querySelector('#gallery-grid').parentElement,photoTrack=document.querySelector('#gallery-grid');
 const photoArrows=['photos-left','photos-right'].map(id=>document.getElementById(id));
 const boothButton=document.querySelector('#open-booth'),boothUpload=document.querySelector('#booth-entry-upload').closest('label'),presets=document.querySelector('.portrait-presets');
 const addresses=[...document.querySelectorAll('.venue-address')].map(n=>n.textContent);
 const main=document.querySelector('main');main.className='palace-main';
 const cover=document.createElement('section');cover.id='invitation';cover.className='pc-cover';cover.setAttribute('aria-labelledby','pc-title');
 cover.innerHTML=`<div class="pc-cover-top"><span>THE WEDDING OF</span><span>25 · 26 / 01 / ${weddingConfig.year}</span></div><div class="pc-cover-seal"><img src="assets/official-wedding-logo.jpg" alt="Meet & Moxali official wedding logo"></div><div class="pc-cover-copy"><span class="pc-invocation">WITH OUR FAMILIES’ BLESSINGS</span><h1 id="pc-title">Meet <i>&</i><br><span>Moxali</span></h1><p>A home full of love.<br>A lifetime together.</p><button class="pc-enter" type="button"><span>Step into our celebration</span><b aria-hidden="true">↘</b></button></div><div class="pc-cover-bottom"><span>ANJAR, GUJARAT</span><span>SCROLL TO UNFOLD <b aria-hidden="true">↓</b></span></div>`;
 const story=document.createElement('section');story.id='our-story';story.className='pc-story';story.setAttribute('aria-labelledby','pc-story-title');
 story.innerHTML=`<div class="pc-story-intro"><span class="pc-flower">${flower}</span><span class="pc-index">02 / HOW FOREVER FOUND US</span><h2 id="pc-story-title">One meeting.<br><em>A thousand little<br>reasons to stay.</em></h2><p>Somewhere between the conversations,<br>the journeys and the everyday moments,<br>we found our forever.</p><span class="pc-story-signature">Meet & Moxali</span></div><div class="pc-story-chapters">${[
 ['A beautiful beginning','One meeting. A heart finding its home.','01',couplePhotos[0]],
 ['Every little journey','Different cities. Always close at heart.','02',couplePhotos[1]],
 ['Our kind of happiness','A little chai. A little laughter. A lifetime of us.','03',couplePhotos[2]],
 ['And now, forever','Every morning. Every journey. Together.','04',couplePhotos[3]]
 ].map(([title,text,no,p])=>`<article class="pc-story-chapter"><div class="pc-story-photo">${photoMarkup(p)}</div><div class="pc-story-gradient"></div><div class="pc-story-caption"><span class="pc-index">OUR STORY / ${no}</span><h3>${title}</h3><p>${text}</p></div></article>`).join('')}</div>`;
 const invitation=document.createElement('section');invitation.id='families';invitation.className='pc-family';
 invitation.innerHTML=`<div class="pc-family-paper"><span class="pc-flower">${flower}</span><span class="pc-index">WITH LOVE, FROM OUR FAMILIES</span><h2>Our happiness.<br><em>Your presence.</em></h2><p>With love in our hearts and the blessings<br>of our families, we invite you to be part<br>of our most beautiful beginning.</p><div class="pc-family-date"><span>25 — 26</span><small>JANUARY ${weddingConfig.year}</small></div><p>SRK Resort & Fern<br>Anjar, Gujarat</p></div>`;
 const gallerySection=document.createElement('section');gallerySection.id='gallery';gallerySection.className='pc-gallery';
 gallerySection.innerHTML=heading('04','THE TWO OF US','Little moments.<br><em>Our whole world.</em>','The real smiles, the in-between moments, and everything we love.')+'<div class="pc-gallery-mount"></div><div class="pc-gallery-controls"><span>WANDER THROUGH OUR MEMORIES</span></div>';
 photoWindow.className='pc-gallery-window';photoTrack.className='pc-gallery-track';
 [...photoTrack.children].forEach(card=>{if(!card.hasAttribute('data-gallery-index'))card.remove();});
 [...photoTrack.children].forEach((card,i)=>{card.className='pc-photo-card';card.innerHTML=`${photoMarkup(gallery[i])}<span class="pc-photo-number">0${i+1} / OUR LITTLE WORLD</span><span class="pc-photo-caption">${en(gallery[i].title)}</span>`;});
 gallerySection.querySelector('.pc-gallery-mount').append(photoWindow);photoArrows.forEach(button=>{button.className='pc-round-button';gallerySection.querySelector('.pc-gallery-controls').append(button);});
 const studio=document.createElement('section');studio.id='selfie';studio.className='pc-studio';
 studio.innerHTML=`<div class="pc-studio-portrait">${photoMarkup(couplePhotos[4])}<span>Your smile<br><i>belongs here.</i></span></div><div class="pc-studio-copy">${heading('05','THE PORTRAIT ATELIER','A little magic.<br><em>A memory to keep.</em>','Pick your celebration, add your photograph, and take a little piece of our wedding home.')}<div class="pc-presets-mount"></div><div class="pc-studio-actions"></div><p class="pc-privacy">Your photographs stay on your device.</p></div>`;
 presets.className='pc-presets';presets.addEventListener('click',e=>{const button=e.target.closest('[data-studio-preset]');if(button)presets.querySelectorAll('button').forEach(n=>n.setAttribute('aria-pressed',String(n===button)));});studio.querySelector('.pc-presets-mount').append(presets);
 boothButton.className='pc-button';boothButton.innerHTML='Open photo studio <span aria-hidden="true">↗</span>';boothUpload.className='pc-upload-button';boothUpload.childNodes.forEach(n=>{if(n.nodeType===3)n.textContent='Use your photograph ';});studio.querySelector('.pc-studio-actions').append(boothButton,boothUpload);
 const letters=document.createElement('section');letters.id='blessings';letters.className='pc-letters';
 letters.innerHTML=heading('06','WORDS WE WILL TREASURE','A blessing.<br><em>A little love, forever.</em>','Leave us a memory, a wish, or a few words from your heart.')+'<div class="pc-notes-mount"></div><div class="pc-letter-mount"></div>';
 notes.className='pc-notes-window';notes.querySelector('#blessing-grid').className='pc-notes-track';pauseNotes.hidden=true;letters.querySelector('.pc-notes-mount').append(notes,pauseNotes);
 form.className='pc-letter-form';form.innerHTML='<div class="pc-letter-heading"><span>TO MEET & MOXALI,</span><span>WITH LOVE ♡</span></div><div class="pc-form-fields"><label>Your name *<span class="pc-name-mount"></span></label><label>Your connection<span class="pc-relation-mount"></span></label><label class="pc-message-label">Your blessing *<span class="pc-message-mount"></span></label></div><div class="pc-letter-submit"><small>Words from your heart,<br>treasured in ours.</small><button class="pc-button" type="submit">Send your blessing ↗</button></div><p id="wish-status" role="status"></p><p class="pc-privacy">Demo guestbook · Your note is visible during this visit.</p>';
 ['.pc-name-mount','.pc-relation-mount','.pc-message-mount'].forEach((selector,i)=>form.querySelector(selector).append(fields[i]));fields[0].placeholder='Your name';fields[1].placeholder='A friend, a sister, family…';fields[2].placeholder='A few words for our forever…';letters.querySelector('.pc-letter-mount').append(form);
 const venues=document.createElement('section');venues.id='venues';venues.className='pc-venues';
 venues.innerHTML=heading('07','WHERE WE COME TOGETHER','We have saved<br><em>a place for you.</em>')+`<div class="pc-venue-grid">${['SRK Resort','Fern'].map((v,i)=>`<article class="pc-venue-card"><span class="pc-index">0${i+1} / ${i?'HALDI & CARNIVAL':'MANDVO · SANGEET · WEDDING'}</span><h3>${v}</h3><p>${addresses[i]||'Anjar, Gujarat'}</p><span class="pc-venue-date">${i?'26':'25–26'} JANUARY ${weddingConfig.year}</span><a class="pc-text-link" href="${mapsUrl(v)}" target="_blank" rel="noopener">Find your way <span aria-hidden="true">↗</span></a></article>`).join('')}</div>`;
 main.replaceChildren(cover,story,invitation,gallerySection,studio,letters,venues);
 document.querySelector('.site-footer')?.remove();document.querySelector('.site-header')?.remove();document.querySelector('.reading-progress')?.remove();
 const chrome=document.createElement('div');chrome.className='pc-chrome';chrome.innerHTML='<a class="pc-wordmark" href="#invitation" aria-label="Back to Meet and Moxali">M <i>&</i> M</a><div class="pc-chrome-actions"></div>';chrome.querySelector('.pc-chrome-actions').prepend(music);music.className='pc-music';document.body.append(chrome);
 const openInvitation=()=>{window.scrollTo({top:0,behavior:'instant'});return Promise.resolve();};
 const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.add('pc-arrived');observer.unobserve(e.target);}},{threshold:.08,rootMargin:'0px 0px 30px'});main.querySelectorAll('.pc-heading,.pc-event-card,.pc-family-paper,.pc-venue-card').forEach(n=>{n.classList.add('pc-arrival');observer.observe(n);});
 html.classList.remove('palace-boot');window.__invitationAppReady=true;window.__palaceInvitation={openInvitation};return{openInvitation};
}
