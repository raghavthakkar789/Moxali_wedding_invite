import { mkdir, rm, copyFile, cp } from 'node:fs/promises';
await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
for (const file of ['index.html', 'styles.css', 'app.mjs', 'content.mjs', 'scroll-story.mjs', 'motion-math.mjs', 'scroll-story.css', 'cinema.mjs', 'cinema-math.mjs', 'cinema.css', 'presentation.css', 'choreography.mjs', 'opening-design.mjs', 'character-motion.css', 'opening-design.css', 'continuous-journey.mjs', 'continuous-cast.mjs','film-manifest.mjs','film-math.mjs','film-player.mjs','reel.css','coded-motion.mjs','coded-art.mjs','coded-stage.mjs','coded-scenes.css']) await copyFile(file, `dist/${file}`);
await cp('assets', 'dist/assets', { recursive: true });
console.log('Built static invitation into dist/');
