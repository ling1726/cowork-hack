// Assemble the Slides artifact's source files into one standalone HTML page.
// Usage: node build-deck.mjs <source dir containing deck.json> <out file>
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [src, out] = process.argv.slice(2);
const deck = JSON.parse(readFileSync(join(src, 'deck.json'), 'utf8'));
const css = readFileSync(join(src, 'deck.css'), 'utf8');
const slides = deck.order
  .map((id) => readFileSync(join(src, 'slides', `${id}.html`), 'utf8').trim())
  .join('\n');
const fontHref = Object.values(deck.faces)[0].href;

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${deck.title}</title>
<link rel="stylesheet" href="${fontHref}">
<style>
${css}
/* ---- standalone viewer ---- */
html, body { margin: 0; height: 100%; background: #0B1219; overflow: hidden; }
body { counter-reset: page; }
#stage { position: absolute; left: 50%; top: 50%; width: 1920px; height: 1080px; transform-origin: 0 0; }
#stage > section { position: absolute; inset: 0; width: 1920px; height: 1080px; visibility: hidden; }
#stage > section.on { visibility: visible; }
#stage > section:not(.on) .in { animation: none; }
#stage > section > aside { display: none; }
x-shape { display: block; }
x-shape[kind="arrow-right"] { clip-path: polygon(0 30%, 60% 30%, 60% 0, 100% 50%, 60% 100%, 60% 70%, 0 70%); }
x-shape[kind="arrow-left"] { clip-path: polygon(100% 30%, 40% 30%, 40% 0, 0 50%, 40% 100%, 40% 70%, 100% 70%); }
x-icon { display: none; }
#hud { position: fixed; right: 16px; bottom: 12px; font: 13px Inter, Arial, sans-serif; color: #B9C4CE; opacity: .7; }
#notes { position: fixed; left: 0; right: 0; bottom: 0; max-height: 30vh; overflow: auto; padding: 16px 24px; background: rgba(11,18,25,.94); color: #F5F3EE; font: 16px/1.5 Inter, Arial, sans-serif; display: none; }
body.show-notes #notes { display: block; }
</style>
</head>
<body>
<div id="stage">
${slides}
</div>
<div id="notes"></div>
<div id="hud"></div>
<script>
const stage = document.getElementById('stage');
const slides = [...stage.children];
const hud = document.getElementById('hud');
const notes = document.getElementById('notes');
let i = Math.max(0, Math.min(slides.length - 1, (parseInt(location.hash.replace('#slide-', ''), 10) || 1) - 1));
function fit() {
  const s = Math.min(innerWidth / 1920, innerHeight / 1080);
  stage.style.transform = 'scale(' + s + ') translate(-50%, -50%)';
}
function show(n) {
  i = Math.max(0, Math.min(slides.length - 1, n));
  slides.forEach((el, k) => el.classList.toggle('on', k === i));
  const aside = slides[i].querySelector('aside');
  notes.textContent = aside ? aside.textContent : '';
  hud.textContent = (i + 1) + ' / ' + slides.length + '  ·  arrows to move, N for notes';
  history.replaceState(null, '', '#slide-' + (i + 1));
}
addEventListener('resize', fit);
addEventListener('keydown', (e) => {
  if (['ArrowRight', 'PageDown', ' '].includes(e.key)) show(i + 1);
  else if (['ArrowLeft', 'PageUp'].includes(e.key)) show(i - 1);
  else if (e.key === 'Home') show(0);
  else if (e.key === 'End') show(slides.length - 1);
  else if (e.key.toLowerCase() === 'n') document.body.classList.toggle('show-notes');
});
stage.addEventListener('click', () => show(i + 1));
fit();
show(i);
</script>
</body>
</html>
`;
writeFileSync(out, html);
console.log('wrote', out, deck.order.length, 'slides');
