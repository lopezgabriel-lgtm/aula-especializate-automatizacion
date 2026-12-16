#!/usr/bin/env node
/* =========================================================================
   build-netlify.mjs — Genera la VERSIÓN DE PRUEBA estática del aula para Netlify.

   Uso:   npm run build:netlify      ->  carpeta dist-netlify/

   Qué hace:
     1. Copia aula/ tal cual (mismo contenido y mismas pantallas).
     2. En cada .html inyecta, igual que el gateway pero sin servidor:
          <head>  -> netlify/demo-repo.js  (progreso en el navegador)
          </body> -> netlify/demo-bar.js   (aviso "Versión de prueba" + reiniciar)
        y una meta "noindex" para que no aparezca en buscadores.
     3. Agrega netlify.toml (cabeceras) y deja fuera las guías internas (.md).

   No incluye LTI, sesión ni backend: sirve para revisar contenido y recorrido.
   ========================================================================= */
import { cp, mkdir, readdir, readFile, rm, writeFile, copyFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'aula');
const DEMO = path.join(ROOT, 'netlify');
const OUT = path.join(ROOT, 'dist-netlify');

const HEAD = '\n<meta name="robots" content="noindex, nofollow">' +
             '\n<script src="demo/demo-repo.js"></script>\n';
const TAIL = '\n<script src="demo/demo-bar.js"></script>\n';

const NETLIFY_TOML = `# Versión de prueba del aula (estática). Ver scripts/build-netlify.mjs
[build]
  publish = "."

[[headers]]
  for = "/*"
  [headers.values]
    X-Robots-Tag = "noindex, nofollow"
    X-Content-Type-Options = "nosniff"

[[headers]]
  for = "/*.html"
  [headers.values]
    Cache-Control = "no-cache"

[[headers]]
  for = "/*.js"
  [headers.values]
    Cache-Control = "no-cache"

[[headers]]
  for = "/*.css"
  [headers.values]
    Cache-Control = "no-cache"
`;

function inject(html) {
  const withHead = /<\/head>/i.test(html) ? html.replace(/<\/head>/i, HEAD + '</head>') : HEAD + html;
  return /<\/body>/i.test(withHead) ? withHead.replace(/<\/body>/i, TAIL + '</body>') : withHead + TAIL;
}

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });
await cp(SRC, OUT, {
  recursive: true,
  filter: (src) => !/\.(md|pdf)$/i.test(src)
});
await mkdir(path.join(OUT, 'demo'), { recursive: true });
await copyFile(path.join(DEMO, 'demo-repo.js'), path.join(OUT, 'demo', 'demo-repo.js'));
await copyFile(path.join(DEMO, 'demo-bar.js'), path.join(OUT, 'demo', 'demo-bar.js'));

let pages = 0;
for (const f of await readdir(OUT)) {
  if (!f.toLowerCase().endsWith('.html')) continue;
  const p = path.join(OUT, f);
  await writeFile(p, inject(await readFile(p, 'utf8')));
  pages++;
}
await writeFile(path.join(OUT, 'netlify.toml'), NETLIFY_TOML);
console.log(`Versión de prueba generada en dist-netlify/ (${pages} páginas).`);
console.log('Para publicarla: arrastrá la carpeta dist-netlify a https://app.netlify.com/drop');
