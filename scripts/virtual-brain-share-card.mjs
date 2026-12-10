// Regenerate the 1200 × 630 Writing and social card after updating the leaderboard.
// CHROME_BIN may point to a headless Chrome executable on the publishing machine.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root));
const data = (path, mime) => `data:${mime};base64,${read(path).toString('base64')}`;
const board = JSON.parse(read('src/data/scientific-worlds/leaderboard.json'));
const worlds = board.matched.worlds + board.pilots.worlds + 1;
const cards = 'public/images/writing/scientific-worlds/';
const output = fileURLToPath(new URL(`${cards}solving-virtual-brain-v${board.version}.png`, root));
// The right-hand illustration in the original card includes the article's exact wiring.
const diagram = data(cards + 'solving-virtual-brain-v1.png', 'image/png');
const serif = data('public/fonts/newsreader-normal.woff2', 'font/woff2');
const mono = data('public/fonts/plexmono-400.woff2', 'font/woff2');
const rows = board.models.map(m => `<div class="row"><span class="rate">${m.percent}%</span>
  <div><strong>${m.name}</strong><small>${m.successes} of ${m.sessions} · effort ${m.effort}</small></div></div>`).join('');
const html = `<!doctype html><meta charset="utf-8"><style>
  @font-face{font-family:Newsreader;src:url(${serif});font-weight:200 800}
  @font-face{font-family:Plex;src:url(${mono})}
  *{box-sizing:border-box}body{margin:0;background:#edf0f1;color:#111d23;font:30px Newsreader,serif}
  main{position:relative;width:1200px;height:630px;overflow:hidden;padding:53px 70px}
  header{border-bottom:2px solid #c8d1d6;padding-bottom:31px}
  .series,small,.caption,footer{font-family:Plex,monospace}
  .series{font-size:22px;color:#0b3a5d;letter-spacing:1px}
  h1{font-size:99px;line-height:1.04;font-weight:460;letter-spacing:-3px;margin:11px 0 6px}
  header p{font-size:36px;margin:0}.caption,small,footer{color:#506a79;font-size:18px}
  .caption{margin:27px 0 16px}.row{display:flex;gap:19px;align-items:center;height:96px}
  .rate{width:123px;font-size:83px;line-height:1;color:#0b3a5d}.row strong{font-size:31px}
  small{display:block;margin-top:6px}footer{position:absolute;left:70px;bottom:42px;line-height:1.5}
  .diagram{position:absolute;left:510px;top:286px;width:640px;height:305px;background:url(${diagram}) -510px -286px / 1200px 630px no-repeat}
  </style><main><header><span class="series">THE MEASURE OF WORLDS / v${board.version}</span>
  <h1>Solving Virtual Brain</h1><p>Understand a brain, then re-engineer it.</p></header>
  <div class="caption">Share of attempts that solved the brain</div>${rows}<div class="diagram"></div>
  <footer>${board.models[0].sessions} attempts per model on ${worlds} brains.<br>Up to 12 hours per attempt.</footer></main>`;
const temp = mkdtempSync(join(tmpdir(), 'virtual-brain-card-'));
try {
  const page = join(temp, 'card.html');
  writeFileSync(page, html);
  execFileSync(process.env.CHROME_BIN || 'chromium', [
    '--headless', '--disable-gpu', '--hide-scrollbars', '--window-size=1200,630',
    '--force-device-scale-factor=1', '--run-all-compositor-stages-before-draw',
    '--virtual-time-budget=3000', '--user-data-dir=' + join(temp, 'profile'),
    '--screenshot=' + output, pathToFileURL(page).href,
  ], { stdio: 'inherit' });
} finally {
  rmSync(temp, { recursive: true, force: true });
}
