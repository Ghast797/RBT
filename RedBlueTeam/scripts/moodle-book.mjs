// Zamienia robocze teksty książki (docs/moodle-ksiazki/robocze/misja_N.md) na rozdziały
// HTML do Moodle (docs/moodle-ksiazki/misja_N/01.html…) i płaski ZIP do importu
// (Książka → Importuj rozdziały). Format MD: docs/moodle-ksiazki/robocze/README.md.
//
//   node scripts/moodle-book.mjs --mission=1        jedna misja
//   node scripts/moodle-book.mjs --mission=1,2,3,4  kilka misji
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const booksDir = path.join(root, 'docs', 'moodle-ksiazki');

const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inline = (s) => escapeHtml(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

/** MD → [{ title, html }] — jeden `## ` to jeden rozdział; `>` i `# ` są pomijane. */
export function parseBook(md) {
  const chapters = [];
  let current = null;
  let para = [];
  let list = [];
  const flushPara = () => {
    if (para.length) current.body.push(`<p>${inline(para.join(' '))}</p>`);
    para = [];
  };
  const flushList = () => {
    if (list.length) current.body.push(`<ul>\n${list.map((li) => `<li>${inline(li)}</li>`).join('\n')}\n</ul>`);
    list = [];
  };
  for (const raw of md.split(/\r?\n/)) {
    const line = raw.trim();
    if (line.startsWith('>') || /^#\s/.test(line)) continue;
    const h = line.match(/^##\s+(.+)$/);
    if (h) {
      if (current) { flushPara(); flushList(); }
      current = { title: h[1].trim(), body: [] };
      chapters.push(current);
      continue;
    }
    if (!current) continue;
    if (line === '') { flushPara(); flushList(); continue; }
    const li = line.match(/^-\s+(.+)$/);
    if (li) { flushPara(); list.push(li[1]); continue; }
    flushList();
    para.push(line);
  }
  if (current) { flushPara(); flushList(); }
  return chapters.map((c) => ({ title: c.title, html: c.body.join('\n') }));
}

export function chapterHtml({ title, html }) {
  return `<!DOCTYPE html>
<html lang="pl"><head><meta charset="utf-8"><title>${inline(title)}</title></head>
<body>
<h2>${inline(title)}</h2>
${html}
</body></html>
`;
}

function buildMission(n) {
  const src = path.join(booksDir, 'robocze', `misja_${n}.md`);
  const outDir = path.join(booksDir, `misja_${n}`);
  const zip = path.join(booksDir, `ksiazka-misja-${n}.zip`);
  const chapters = parseBook(fs.readFileSync(src, 'utf8'));
  if (chapters.length === 0) throw new Error(`${src}: brak rozdziałów (## Tytuł)`);

  fs.mkdirSync(outDir, { recursive: true });
  for (const f of fs.readdirSync(outDir)) if (f.endsWith('.html')) fs.rmSync(path.join(outDir, f));
  chapters.forEach((c, i) => {
    fs.writeFileSync(path.join(outDir, `${String(i + 1).padStart(2, '0')}.html`), chapterHtml(c));
  });

  fs.rmSync(zip, { force: true });
  execFileSync('powershell.exe', [
    '-NoProfile', '-Command',
    `Compress-Archive -Path '${path.join(outDir, '*.html')}' -DestinationPath '${zip}' -Force`,
  ]);
  console.log(`Misja ${n}: ${chapters.length} rozdz. → ${path.relative(root, outDir)}, ${path.relative(root, zip)}`);
  chapters.forEach((c, i) => console.log(`  ${String(i + 1).padStart(2, '0')}  ${c.title}`));
}

const SKIP_IN_KB = /^Chcesz uniknąć hakowania/;

/** Baza wiedzy: jedna książka, rozdział = misja, podrozdziały = rozdziały jej książki. */
function buildKnowledgeBase(missions) {
  const outDir = path.join(booksDir, 'baza_wiedzy');
  const zip = path.join(booksDir, 'baza-wiedzy.zip');
  fs.mkdirSync(outDir, { recursive: true });
  for (const f of fs.readdirSync(outDir)) if (f.endsWith('.html')) fs.rmSync(path.join(outDir, f));

  missions.forEach((n, i) => {
    const md = fs.readFileSync(path.join(booksDir, 'robocze', `misja_${n}.md`), 'utf8');
    const title = (md.match(/^#\s+(.+)$/m)?.[1] ?? `Misja ${n}`).trim();
    const body = parseBook(md)
      .filter((c) => !SKIP_IN_KB.test(c.title))
      .map((c) => `<h3>${inline(c.title)}</h3>\n${c.html}`)
      .join('\n');
    fs.writeFileSync(path.join(outDir, `${String(i + 1).padStart(2, '0')}.html`), chapterHtml({ title, html: body }));
    console.log(`  ${String(i + 1).padStart(2, '0')}  ${title}`);
  });

  fs.rmSync(zip, { force: true });
  execFileSync('powershell.exe', [
    '-NoProfile', '-Command',
    `Compress-Archive -Path '${path.join(outDir, '*.html')}' -DestinationPath '${zip}' -Force`,
  ]);
  console.log(`Baza wiedzy: ${missions.length} rozdz. → ${path.relative(root, outDir)}, ${path.relative(root, zip)}`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const list = (name) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split('=')[1].split(',').map((s) => s.trim());
  const missions = list('mission');
  const kb = list('baza');
  if (!missions && !kb) {
    console.error('Użycie: node scripts/moodle-book.mjs --mission=1[,2,…] [--baza=1,2,…]');
    process.exit(1);
  }
  for (const n of missions ?? []) buildMission(n);
  if (kb) buildKnowledgeBase(kb);
}
