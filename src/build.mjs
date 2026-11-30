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
// Serve as páginas do repositório público (branch main) com cache de borda curto.
// Subir um commit no main publica a mudança em até ~2 minutos.
const BASE = 'https://raw.githubusercontent.com/psicologiaemdoses/cp-le-02-lan-amento-de-dezembro-2026-lps-com-kevin/main/';
const SLUGS = ${JSON.stringify(Object.keys(pages))};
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
    // Aceita cp-le02 e cp-Le02 (qualquer caixa), com ou sem barra final
    const path = url.pathname.toLowerCase().replace(/\\/+$/, '');
    const m = path.match(/^\\/cp-le02\\/([a-z0-9-]+)$/);
    const slug = m && SLUGS.includes(m[1]) ? m[1] : null;
    const im = path.match(/^\\/cp-le02\\/img\\/([a-z0-9-]+\\.webp)$/);
    if (im) {
      const img = await fetch(BASE + 'img/' + im[1], { cf: { cacheTtl: 86400, cacheEverything: true } });
      if (!img.ok) return new Response('Imagem não encontrada', { status: 404 });
      return new Response(request.method === 'HEAD' ? null : img.body, {
        headers: { 'content-type': 'image/webp', 'cache-control': 'public, max-age=86400', 'x-robots-tag': 'noindex' },
      });
    }
    if (!slug) {
      return new Response('Página não encontrada', {
        status: 404,
        headers: { 'content-type': 'text/plain; charset=utf-8', 'x-robots-tag': 'noindex, nofollow' },
      });
    }
    const origin = await fetch(BASE + slug + '/index.html', { cf: { cacheTtl: 120, cacheEverything: true } });
    if (!origin.ok) return new Response('Página indisponível', { status: 503, headers: { 'x-robots-tag': 'noindex, nofollow' } });
    return new Response(request.method === 'HEAD' ? null : origin.body, { headers: HEADERS });
  },
};
`;
writeFileSync(join(root, 'worker.js'), worker);
console.log('ok:', Object.keys(pages).join(', '), '+ worker.js');
