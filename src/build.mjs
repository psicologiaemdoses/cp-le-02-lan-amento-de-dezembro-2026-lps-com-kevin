// Gera as páginas HTML e o worker da Cloudflare. Uso: node src/build.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildCapture } from './capture.mjs';
import { buildCaptureC } from './capture-c.mjs';
import { buildObrigado } from './obrigado.mjs';
import { readFileSync } from 'node:fs';
const FAV = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'favicons.json'), 'utf8'));
function withFavicon(slug, html) {
  const f = FAV[slug];
  if (!f || html.includes('rel="icon"')) return html;
  const svg = 'data:image/svg+xml,' + encodeURIComponent(f.svg);
  const tag = `<link rel="icon" type="image/svg+xml" href="${svg}">\n<link rel="icon" type="image/png" sizes="96x96" href="data:image/png;base64,${f.png}">\n<link rel="apple-touch-icon" href="data:image/png;base64,${f.png}">\n`;
  return html.replace('<title>', tag + '<title>');
}

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pages = {
  'inscricao-a': buildCapture('a'),
  'inscricao-b': buildCapture('b'),
  'inscricao-c': buildCaptureC(),
  'inscricao-d': readFileSync(join(root, 'src', 'pages', 'inscricao-d.html'), 'utf8'),
  'inscricao-e': readFileSync(join(root, 'src', 'pages', 'inscricao-e.html'), 'utf8'),
  'inscricao-f': readFileSync(join(root, 'src', 'pages', 'inscricao-f.html'), 'utf8'),
  'boas-vindas-a-vdobg': buildObrigado(),
};

for (const [slug, html] of Object.entries(pages)) {
  mkdirSync(join(root, slug), { recursive: true });
  writeFileSync(join(root, slug, 'index.html'), withFavicon(slug, html));
}

const worker = `// Gerado por src/build.mjs. Não edite à mão.
// Serve as páginas do repositório público (branch main) com cache de borda curto.
// Subir um commit no main publica a mudança em até ~2 minutos.
const REPO = 'psicologiaemdoses/cp-le-02-lan-amento-de-dezembro-2026-lps-com-kevin';
const RAW = 'https://raw.githubusercontent.com/' + REPO + '/main/';
const CDN = 'https://cdn.jsdelivr.net/gh/' + REPO + '@main/';
const SLUGS = ${JSON.stringify(Object.keys(pages))};
const HEADERS = {
  'content-type': 'text/html; charset=utf-8',
  'x-robots-tag': 'noindex, nofollow',
  'cache-control': 'public, max-age=120',
};
// 3 tentativas no GitHub raw e uma no jsDelivr. Erro nunca vai para o cache.
async function pull(path, ttl) {
  for (let i = 0; i < 4; i++) {
    try {
      const r = await fetch((i < 3 ? RAW : CDN) + path, {
        cf: { cacheEverything: true, cacheTtlByStatus: { '200-299': ttl, '300-599': -1 } },
      });
      if (r.ok) return r;
    } catch (e) {}
    await new Promise((res) => setTimeout(res, 150 * (i + 1)));
  }
  return null;
}
const fail = () => new Response('Indisponível, tente novamente', {
  status: 503,
  headers: { 'cache-control': 'no-store', 'x-robots-tag': 'noindex, nofollow' },
});
export default {
  async fetch(request) {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method not allowed', { status: 405 });
    }
    const url = new URL(request.url);
    // Aceita cp-le02 e cp-Le02 (qualquer caixa), com ou sem barra final
    const path = url.pathname.toLowerCase().replace(/\\/+$/, '');
    const head = request.method === 'HEAD';
    const im = path.match(/^\\/cp-le02\\/img\\/([a-z0-9-]+\\.webp)$/);
    if (im) {
      const img = await pull('img/' + im[1], 86400);
      if (!img) return fail();
      return new Response(head ? null : img.body, {
        headers: { 'content-type': 'image/webp', 'cache-control': 'public, max-age=86400', 'x-robots-tag': 'noindex' },
      });
    }
    const m = path.match(/^\\/cp-le02\\/([a-z0-9-]+)$/);
    if (!m || !SLUGS.includes(m[1])) {
      return new Response('Página não encontrada', {
        status: 404,
        headers: { 'content-type': 'text/plain; charset=utf-8', 'x-robots-tag': 'noindex, nofollow' },
      });
    }
    const page = await pull(m[1] + '/index.html', 120);
    if (!page) return fail();
    return new Response(head ? null : page.body, { headers: HEADERS });
  },
};
`;
writeFileSync(join(root, 'worker.js'), worker);
console.log('ok:', Object.keys(pages).join(', '), '+ worker.js');
