// Снимки экранов направлений: node docs/design/v5/tools/shoot.mjs [chrome.exe]
// Использует установленный Chrome/Edge в режиме headless, без зависимостей и сети.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const browser = process.argv[2] || ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(existsSync);
const profile = mkdtempSync(join(tmpdir(), 'vd-shot-'));
const page = pathToFileURL(join(root, 'directions.html')).href;
const shots = [];
for (const d of ['L', 'A', 'B', 'C']) {
  shots.push([d, 'home'], [d, 'onboarding'], [d, 'schedule'], [d, 'home', 'story'], [d, 'home', 'month'], [d, 'home', 'year'], [d, 'home', 'day'], [d, 'schedule', 'sheet']);
}
const only = process.env.ONLY;
const pages = [["owner-gloss", "only=owner", 1440, 1340], ["compare-home", "compare=home", 1440, 1560], ["compare-onboarding", "compare=onboarding", 1440, 1560], ["compare-schedule", "compare=schedule", 1440, 1560], ["fonts-compare", "only=fonts", 1400, 1500], ["logo", "only=logo", 1400, 560], ["colors-contrast", "only=colors", 1400, 1620]];
for (const [name, q, w, h] of pages) {
  if (only && !name.startsWith(only)) continue;
  execFileSync(browser, ["--headless=new", "--disable-gpu", "--hide-scrollbars", `--user-data-dir=${profile}`, "--allow-file-access-from-files",
    "--force-device-scale-factor=1", `--window-size=${w},${h}`, "--virtual-time-budget=4000", `--screenshot=${join(root, "screens", name + ".png")}`, `${page}?${q}`], { stdio: "ignore" });
  console.log(name);
}
for (const [d, screen, state] of shots) {
  const name = `${d}-${screen}${state ? '-' + state : ''}`;
  if (only && !name.startsWith(only)) continue;
  const url = `${page}?shot=${d}&screen=${screen}${state ? '&state=' + state : ''}`;
  const out = join(root, 'screens', `${name}.png`);
  execFileSync(browser, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--user-data-dir=${profile}`, '--allow-file-access-from-files',
    '--force-device-scale-factor=2', '--window-size=390,844', '--virtual-time-budget=4000', `--screenshot=${out}`, url], { stdio: 'ignore' });
  console.log(name);
}
