// Generuje odsyłacze .claude/skills/<nazwa>/SKILL.md do skilli z .agents/skills/.
// Jedno źródło treści: .agents/skills/ (czyta je Antigravity). Claude Code czyta .claude/skills/.
// Uruchom z katalogu głównego repo po dodaniu skilla albo zmianie jego opisu:
//   node .agents/skills/sync-claude-skills.mjs
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const srcDir = path.join(root, '.agents', 'skills');
const dstDir = path.join(root, '.claude', 'skills');

for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const src = path.join(srcDir, entry.name, 'SKILL.md');
  if (!fs.existsSync(src)) continue;
  const text = fs.readFileSync(src, 'utf-8').replace(/\r\n/g, '\n');
  const fm = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!fm) throw new Error(`Brak frontmattera w ${src}`);
  const body = [
    `<!-- Wygenerowane przez .agents/skills/sync-claude-skills.mjs. Nie edytuj: zmieniaj .agents/skills/${entry.name}/SKILL.md. -->`,
    '',
    `Treść tego skilla jest w \`.agents/skills/${entry.name}/SKILL.md\` (wspólna dla Claude i Antigravity).`,
    `Przeczytaj ten plik w całości i wykonaj go. Ścieżki względne w nim liczą się od \`.agents/skills/${entry.name}/\`.`,
    '',
  ].join('\n');
  const out = path.join(dstDir, entry.name, 'SKILL.md');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, `---\n${fm[1]}\n---\n\n${body}`);
  console.log(`ok  ${entry.name}`);
}
