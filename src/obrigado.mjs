import { CONFIG } from './config.mjs';
import { head, FOOTER, pic } from './shared.mjs';

const TITLE = 'A sua vaga está garantida | Imersão Atraia Pacientes com IA';
const DESC =
  'Compra confirmada. Entre no grupo do WhatsApp e responda a pesquisa da Imersão Atraia Pacientes com IA.';

const EXTRA_CSS = `
.ty{padding:36px 0 56px}
.ty .grid{display:grid;gap:34px}
@media(min-width:900px){.ty .grid{max-width:760px}}
.seal-ok{display:inline-flex;align-items:center;gap:8px;background:var(--olive-d);color:#F7F3E6;font-weight:700;font-size:14px;letter-spacing:.04em;padding:8px 14px;border-radius:10px}
.seal-ok svg{width:18px;height:18px;fill:none;stroke:var(--gold-l);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.ty .small{font-size:13px;font-weight:600;letter-spacing:.09em;text-transform:uppercase;color:var(--olive);margin:22px 0 10px}
.ty h1{font-size:clamp(36px,9vw,60px);margin-bottom:14px}
.ty .sub{font-size:clamp(18px,3.8vw,22px);margin-bottom:28px}
.step{display:grid;grid-template-columns:auto 1fr;gap:6px 16px;align-items:start;text-decoration:none;color:inherit;border-radius:16px;padding:22px;margin-bottom:16px;border:1.5px solid var(--line);background:var(--card);transition:transform .15s,box-shadow .15s}
.step:hover{transform:translateY(-2px);box-shadow:0 8px 20px rgba(62,74,39,.15)}
.step .ico{width:48px;height:48px;border-radius:12px;background:var(--bg2);display:flex;align-items:center;justify-content:center;font-family:'Montserrat';font-weight:900;font-size:22px;color:var(--wine);grid-row:span 3}
.step .lab{font-size:12.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--olive)}
.step h2{font-size:21px;margin:2px 0 6px}
.step p{margin:0;font-size:16px}
.step .go{grid-column:1/-1;display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:14px;padding-top:14px;border-top:1px solid var(--line);font-family:'Montserrat';font-weight:800;font-size:16px;color:var(--wine)}
.step .go span.ar{font-size:22px}
.step.main{background:var(--olive-d);border-color:var(--olive-d);color:#F7F3E6;box-shadow:0 10px 26px rgba(62,74,39,.28)}
.step.main .ico{background:var(--gold);color:#241a05}
.step.main .lab{color:var(--gold-l)}
.step.main h2{color:#fff}
.step.main .go{border-top-color:rgba(255,255,255,.25);color:var(--gold-l)}
.step.survey .go{border:0;margin-top:18px;padding:17px 20px;border-radius:14px;background:#15913F;color:#fff;font-size:17px;box-shadow:0 10px 22px -10px rgba(21,145,63,.8);animation:pulse 1.9s ease-out infinite}
.step.survey:hover .go{background:#12803A}
@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(21,145,63,.55),0 10px 22px -10px rgba(21,145,63,.8);transform:scale(1)}50%{transform:scale(1.025)}70%{box-shadow:0 0 0 16px rgba(21,145,63,0),0 10px 22px -10px rgba(21,145,63,.8)}100%{box-shadow:0 0 0 0 rgba(21,145,63,0),0 10px 22px -10px rgba(21,145,63,.8);transform:scale(1)}}
@media(prefers-reduced-motion:reduce){.step.survey .go{animation:none}}
.before h2{font-size:clamp(24px,5vw,32px);margin-bottom:18px}
.bgrid{display:grid;gap:14px}
@media(min-width:760px){.bgrid{grid-template-columns:repeat(3,1fr)}}
.bgrid .card{font-size:16px}
.duv{margin-top:20px;font-size:16px}
.duv a{color:var(--wine);font-weight:700}
.conf{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:0}
main,footer{position:relative;z-index:1}
.conf i{position:absolute;top:-24px;width:8px;height:14px;opacity:.85;border-radius:2px;animation:fall linear infinite}
@keyframes fall{to{transform:translateY(110vh) rotate(540deg)}}
@media(prefers-reduced-motion:reduce){.conf{display:none}}
`;

const check = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
const arrow = `<span class="ar" aria-hidden="true">&rarr;</span>`;

export function buildObrigado() {
  const colors = ['#B8913A', '#5B6B3A', '#6E1F2F', '#E9D9AC'];
  const confetti = Array.from({ length: 16 }, (_, i) => {
    const left = Math.round((i * 100) / 16 + (i % 3) * 2);
    const dur = 7 + (i % 5) * 1.6;
    const delay = -((i * 1.3) % 9);
    return `<i style="left:${left}%;background:${colors[i % 4]};animation-duration:${dur}s;animation-delay:${delay}s"></i>`;
  }).join('');

  return `${head({ title: TITLE, description: DESC }).replace('</style>', EXTRA_CSS + '</style>')}
<div class="conf" aria-hidden="true">${confetti}</div>
<main>
<section class="ty"><div class="wrap grid">
  <div>
    <span class="seal-ok">${check} Compra confirmada</span>
    <div class="small">Imersão Atraia Pacientes com IA</div>
    <h1>A sua vaga está <em class="hl">garantida.</em></h1>
    <p class="sub">Nos vemos domingo, 13/12, das 14h às 17h, ao vivo.</p>

    <a class="step main" href="${CONFIG.GRUPO_WHATSAPP_URL}" target="_blank" rel="noopener" data-cta="grupo_whatsapp">
      <span class="ico">1</span>
      <span class="lab">Passo 1</span>
      <h2>Entre no grupo do WhatsApp</h2>
      <p>É por lá que eu aviso o link da aula, o horário e os materiais. Entre agora para não perder nenhum aviso.</p>
      <span class="go">Entrar no grupo do WhatsApp ${arrow}</span>
    </a>

    <a class="step survey" href="${CONFIG.PESQUISA_URL}" target="_blank" rel="noopener" data-cta="pesquisa">
      <span class="ico">2</span>
      <span class="lab">Passo 2</span>
      <h2>Responda a pesquisa (2 minutos)</h2>
      <p>Conta para mim onde você está hoje no seu atendimento, quem você quer atender e o que mais trava você na hora de criar conteúdo. As respostas ajudam a montar a aula em cima do que você precisa.</p>
      <span class="go">Responder a pesquisa ${arrow}</span>
    </a>
  </div>
</div></section>

<section class="alt before"><div class="wrap">
  <h2>Antes de domingo</h2>
  <div class="bgrid">
    <div class="card"><p>Confira o seu e-mail, inclusive a caixa de spam, com a confirmação da compra.</p></div>
    <div class="card"><p>Separe papel e caneta, ou um arquivo no computador, para montar a sua primeira semana de conteúdo durante a aula.</p></div>
    <div class="card"><p>Se você adicionou o Kit conteúdo sem cara de IA, o material chega por e-mail depois da imersão.</p></div>
  </div>
  <p class="duv">Dúvidas: <a href="mailto:${CONFIG.EMAIL_DUVIDAS}" data-cta="email_duvidas">${CONFIG.EMAIL_DUVIDAS}</a></p>
</div></section>
</main>
${FOOTER}
<script>
(function(){
  window.dataLayer=window.dataLayer||[];
  document.querySelectorAll('[data-cta]').forEach(function(a){
    a.addEventListener('click',function(){window.dataLayer.push({event:'cta_click',cta_id:a.getAttribute('data-cta')});});
  });
})();
</script>
</body>
</html>
`;
}
