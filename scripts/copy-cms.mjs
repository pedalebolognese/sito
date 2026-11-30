// Copia il pannello (Sveltia CMS) da node_modules a public/admin/cms/, così /admin/
// lo carica dal nostro sito e non da un CDN esterno. La versione è fissata in package.json:
// si aggiorna con "npm install @sveltia/cms@<versione> --save-exact" (Dependabot lo propone da solo).
import { cpSync, mkdirSync, readdirSync, rmSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { readFileSync } from 'node:fs';

const pkg = join('node_modules', '@sveltia', 'cms');
const src = join(pkg, 'dist');
const dest = join('public', 'admin', 'cms');

if (!existsSync(join(src, 'sveltia-cms.js'))) {
  console.error('[copy-cms] sveltia-cms.js non trovato: hai lanciato "npm install"?');
  process.exit(1);
}
rmSync(dest, { recursive: true, force: true });
mkdirSync(join(dest, 'chunks'), { recursive: true });
cpSync(join(src, 'sveltia-cms.js'), join(dest, 'sveltia-cms.js'));
// i pezzi caricati al bisogno (login, mappe…), senza le mappe di debug (.map)
for (const f of readdirSync(join(src, 'chunks'), { recursive: true })) {
  const s = join(src, 'chunks', f);
  if (String(f).endsWith('.js')) cpSync(s, join(dest, 'chunks', f), { recursive: true });
}
console.log(`[copy-cms] Sveltia CMS ${JSON.parse(readFileSync(join(pkg, 'package.json'), 'utf8')).version} copiato in ${dest}`);
