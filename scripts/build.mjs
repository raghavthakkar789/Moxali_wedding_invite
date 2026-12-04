import { mkdir, rm, copyFile, cp } from 'node:fs/promises';
await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
for (const file of ['book-memory.mjs','royal-palette.css','wardrobe-plan.mjs','event-wardrobe.mjs','event-wardrobe.css','keepsake-design.mjs','keepsake-collection.css','wedding-art.mjs','wedding-experience.css','guest-atelier.css','guest-design.mjs','couple-photos.mjs','photo-booth.mjs','face-effects.mjs','index.html','card-projection.mjs','card-tracking.mjs','emerald-ivory.css','refinement.mjs','guest-features.mjs','event-config.mjs','invitation.css','editorial-story.mjs','directed-story.mjs','story-direction.mjs','directed-story.css','cinematic-invite.css','opening-sequence.mjs','opening-math.mjs','opening-sequence.css','cinematic-effects.mjs','app.mjs','english-invitation.mjs','scroll-frames.mjs','frame-sequences.mjs','translations.mjs','content.mjs','film-manifest.mjs']) await copyFile(file, `dist/${file}`);
await cp('assets', 'dist/assets', { recursive: true });
console.log('Built static invitation into dist/');
