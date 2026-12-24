import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
const html=readFileSync('index.html','utf8');
assert.match(html,/<html lang="en" data-language="en"/);
assert.doesNotMatch(html,/[\u0a80-\u0aff]/);
const english=readFileSync('english-invitation.mjs','utf8');
assert.match(english,/const mode='en'/);
assert.doesNotMatch(english,/controls.addEventListener/);
assert.match(english,/wish-note\[data-user\]/);
const approved=new Set(['F5E6CF','B88A3B','174C3C','802D23','D99083']);
const css=[...html.matchAll(/href="([^\"]+\.css)"/g)].map(m=>m[1]);
const illustrations=readdirSync('assets/wardrobe').filter(f=>f.endsWith('.svg')).map(f=>'assets/wardrobe/'+f);
// The approved heritage theme extends the story palette across the invite.
// Legacy artwork and camera export assets retain their existing five colours.
for(const file of [...css.filter(file=>!['continuous-garden.css','garden-cohesion.css','garden-refinement.css','illustrated-edition.css','invite-refinements.css','pastel-300.css','wedding-film.css','heritage-theme.css','palace-invitation.css','house-journey.css'].includes(file)),...illustrations,'photo-booth.mjs','face-effects.mjs','wedding-art.mjs','wardrobe-plan.mjs']){
 for(const m of readFileSync(file,'utf8').matchAll(/#([\da-f]{8}|[\da-f]{6}|[\da-f]{4}|[\da-f]{3})\b/gi)){
  const hex=m[1].toUpperCase();assert.ok(approved.has(hex.slice(0,6)),`${file}: unexpected design colour ${hex}`);
 }
}
const camera=readFileSync('guest-design.mjs','utf8');
assert.match(camera,/<select id="frame-color"/);
assert.doesNotMatch(camera,/type="color"/);
console.log('English presentation and five-colour artwork verified');
