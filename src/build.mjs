// Gera as páginas HTML e o worker da Cloudflare. Uso: node src/build.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildCapture } from './capture.mjs';
import { buildObrigado } from './obrigado.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pages = {
  'inscricao-a': buildCapture('a'),
  'inscricao-b': buildCapture('b'),
  'boas-vindas-a-vdobg': buildObrigado(),
};

for (const [slug, html] of Object.entries(pages)) {
  mkdirSync(join(root, slug), { recursive: true });
  writeFileSync(join(root, slug, 'index.html'), html);
}

const worker = `// Gerado por src/build.mjs. Não edite à mão.
const PAGES = ${JSON.stringify(pages)};
const HEADERS = {
  'content-type': 'text/html; charset=utf-8',
  'x-robots-tag': 'noindex, nofollow',
  'cache-control': 'public, max-age=120',
};
export default {
  async fetch(request) {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method not allowed', { status: 405 });
    }
    const url = new URL(request.url);
    // Aceita cp-le02 e cp-Le02 (e qualquer caixa), com ou sem barra final
    const path = url.pathname.toLowerCase().replace(/\\/+$/, '');
    const m = path.match(/^\\/cp-le02\\/([a-z0-9-]+)$/);
    const html = m && PAGES[m[1]];
    if (!html) {
      return new Response('Página não encontrada', {
        status: 404,
        headers: { 'content-type': 'text/plain; charset=utf-8', 'x-robots-tag': 'noindex, nofollow' },
      });
    }
    return new Response(request.method === 'HEAD' ? null : html, { headers: HEADERS });
  },
};
`;
writeFileSync(join(root, 'worker.js'), worker);
console.log('ok:', Object.keys(pages).join(', '), '+ worker.js');
