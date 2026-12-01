// Página de captura C: "aula ao vivo". Mesmo texto, preço, FAQ, rodapé, WhatsApp e rastreio da A.
import { CONFIG } from './config.mjs';
import { head, FOOTER, WA_BUTTON, captureScript } from './shared.mjs';
import { TITLE, DESC, CTA, VARIANTS, buy, garantiaLinha, priceCard } from './capture.mjs';

const d = VARIANTS.a;
const LOTE = CONFIG.LOTE;
const lotePart = LOTE.toLowerCase();
const CDN = 'https://cdn.jsdelivr.net/gh/psicologiaemdoses/cp-le-02-lan-amento-de-dezembro-2026-lps-com-kevin@main/vid/';

const ANN = 'Imersão ao vivo ✦ Domingo, 13/12 ✦ Das 14h às 17h ✦ Ingresso R$19,97 ✦ Lote zero ✦ Garantia de 7 dias';
const annGroup = (hidden) => `<div class="g"${hidden ? ' aria-hidden="true"' : ''}>${[0, 1, 2].map(() => `<span>${ANN} ✦ </span>`).join('')}</div>`;

const bandGroup = () => `<div class="g">${Array.from({ length: 6 }, () => '<span>Atraia pacientes com IA <i>✦</i></span>').join('')}</div>`;
const bands = `<div class="cc-bands" aria-hidden="true">
  <div class="cc-band b1"><div class="trk">${bandGroup()}${bandGroup()}</div></div>
  <div class="cc-band b2"><div class="trk">${bandGroup()}${bandGroup()}</div></div>
</div>`;

const img = (name, alt, { eager = false, w = 800, w2 = 480 } = {}) => {
  const b = '/cp-le02/img/' + name;
  return `<img src="${b}-${w}.webp" srcset="${b}-${w2}.webp ${w2}w, ${b}-${w}.webp ${w}w" sizes="(min-width:900px) 520px, 92vw" alt="${alt}" decoding="async"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}>`;
};

const arrowRight = `<svg class="arrow ar-h" viewBox="0 0 120 60" aria-hidden="true"><path pathLength="1" d="M4 40 C 34 4, 78 4, 108 34"/><path pathLength="1" d="M92 32 L109 35 L104 18"/></svg>`;
const arrowDown = `<svg class="arrow ar-v" viewBox="0 0 60 80" aria-hidden="true"><path pathLength="1" d="M30 4 C 8 24, 52 44, 30 70"/><path pathLength="1" d="M17 56 L30 71 L43 56"/></svg>`;
const sparkle = `<svg class="spk" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1 L14.4 9.6 L23 12 L14.4 14.4 L12 23 L9.6 14.4 L1 12 L9.6 9.6 Z"/></svg>`;

const aulas = [
  ['A IA ao vivo', 'Veja o mesmo pedido, sem contexto e com contexto, e entenda por que um texto serve para qualquer psicóloga e o outro só você escreveria.'],
  ['O contexto que muda tudo', 'Aprenda o que a IA precisa saber sobre o seu público e o seu jeito de falar, dentro da ética da sua profissão.'],
  ['A sua primeira semana de conteúdo', 'Saia com ela pronta, feita ao vivo, para você focar em atender.'],
  ['Atrair quem pode pagar', 'Entenda como o seu conteúdo passa a falar com pacientes e clientes que pagam o valor da sua sessão.'],
];

const sched = [
  ['14h00', 'A IA está aí. O mesmo pedido, sem contexto e com contexto.'],
  ['14h20', 'O contexto que faz a IA falar do seu jeito, para o seu público.'],
  ['14h50', 'A sua primeira semana de conteúdo, feita ao vivo.'],
  ['15h20', 'Como seguir depois da aula e o próximo passo para quem quiser continuar.'],
  ['16h10', 'Perguntas.'],
  ['16h45', 'Sorteio de uma análise de perfil.'],
  ['17h00', 'Encerramento.'],
];

const photoFig = (name, alt, cap, opts) => `<figure class="cc-fig" data-rv><div class="fr">${img(name, alt, opts)}</div><figcaption>${cap}</figcaption></figure>`;

const CSS_C = `
body.cap-c{--hb:#0F1B3D;--hb-rgb:15,27,61;--g:#D4A847;--cream:#F4F1E8;--c-wine:#16296A;--c-olive:#0C4A57;--acc:#1B3A8A;--h2c:#0F1B3D;--lt:#F7F5EE;--bg2:#ECEFF2;padding-top:38px}
body.cap-c .bar{background:#0A1230}
body.cap-c .wa{background:#0F1B3D}
/* barra de anuncios */
.cc-ann{position:fixed;top:0;left:0;right:0;height:38px;z-index:70;background:#070D22;color:#F3E3B5;overflow:hidden;display:flex;align-items:center;border-bottom:1px solid rgba(212,168,71,.5);font-size:13px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap}
.cc-ann .trk{display:flex;width:max-content;animation:ccm 46s linear infinite}
.cc-ann .g{display:flex;flex:none}
.cc-ann span{padding-right:.2em}
@keyframes ccm{to{transform:translateX(-50%)}}
/* hero */
.cc-hero{position:relative;background:#0F1B3D;color:var(--cream);overflow:hidden}
.cc-hero .net{position:absolute;inset:0;opacity:.9;pointer-events:none}
.cc-grid{position:relative;max-width:1440px;margin:0 auto;padding:0 24px;display:grid;grid-template-columns:1.08fr .92fr;align-items:center;min-height:calc(100svh - 38px)}
.cc-txt{position:relative;z-index:2;padding:22px 0;container-type:inline-size}
.cc-hero .kicker{color:#E9D9AC;font-size:12px;letter-spacing:.07em;margin:0 0 clamp(8px,1.6vh,16px)}
.cc-hero h1{color:#FBF6E9;font-size:clamp(30px,min(4.5vw,7.7vh),66px);line-height:1.06;letter-spacing:-.02em;margin:0 0 clamp(8px,1.6vh,16px);text-wrap:balance}
.cc-hero .open{color:var(--g);font-weight:600;font-size:clamp(17px,min(2vw,3vh),26px);line-height:1.3;margin:0 0 clamp(6px,1.2vh,12px)}
.cc-hero .sub{color:#F3EBD7;font-size:clamp(16px,min(1.5vw,2.7vh),20px);line-height:1.5;margin:0 0 clamp(4px,1vh,8px);max-width:32em}
.cc-hero .date{color:#fff;font-weight:700;margin:0 0 clamp(10px,2vh,20px)}
.cc-act{display:flex;align-items:center;gap:18px;flex-wrap:wrap}
.cc-hero .btn{width:auto;min-width:0;flex:0 1 380px;padding:clamp(13px,2.1vh,19px) 26px;position:relative}
.cc-hero .price{margin:0;padding:clamp(7px,1.3vh,12px) 18px;border:0;border-radius:14px}
.cc-hero .price .v{font-size:clamp(24px,4vh,34px)}
.cc-hero .under{color:#D9CDB5;margin:clamp(8px,1.4vh,12px) 0 0}
.cc-hero .rec{color:#E9DFC8;background:none;border:0;border-left:3px solid var(--g);border-radius:0;padding:2px 0 2px 14px;margin:clamp(10px,2vh,18px) 0 0;font-size:15px;line-height:1.5;max-width:40em}
.cc-hero .micro{color:#D9CDB5;margin:8px 0 0}
.cc-pic{position:relative;justify-self:end;height:min(calc(100svh - 38px),800px);aspect-ratio:710/960;width:auto;max-width:100%}
.cc-pic .ph{position:absolute;inset:0;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 26%,#000 74%,transparent 100%),linear-gradient(180deg,transparent 0,#000 14%,#000 70%,transparent 100%);-webkit-mask-composite:source-in;mask-image:linear-gradient(90deg,transparent 0,#000 26%,#000 74%,transparent 100%),linear-gradient(180deg,transparent 0,#000 14%,#000 70%,transparent 100%);mask-composite:intersect}
.cc-pic .ph{overflow:hidden}
.cc-pic img{width:100%;height:100%;object-fit:cover;display:block;transform:scale(1.07)}
/* baloes */
.bal{position:absolute;z-index:3;max-width:48%;padding:10px 14px;border-radius:16px 16px 16px 4px;background:#fff;color:#2B2A24;font-size:clamp(12.5px,1.05vw,15px);font-weight:600;line-height:1.3;box-shadow:0 14px 28px -12px rgba(0,0,0,.55);animation:ccf 6s ease-in-out infinite}
.bal small{display:block;font-size:10.5px;letter-spacing:.07em;text-transform:uppercase;color:#1B3A8A;margin-bottom:3px;font-weight:700}
.bal.b1{right:1%;top:3%;border-radius:16px 16px 4px 16px;min-width:150px}
.bal.b2{left:0;top:17%;max-width:29%;background:#F1EEE0;color:#4a473c;animation-delay:-2s}
.bal.b3{left:0;top:40%;max-width:29%;background:var(--g);color:#241a05;animation-delay:-4s}
.bal.b3 small{color:#5a4210}
.cur{display:inline-block;width:2px;height:1.05em;background:currentColor;margin-left:2px;vertical-align:-.15em;animation:ccb 1s steps(1) infinite}
@keyframes ccb{50%{opacity:0}}
@keyframes ccf{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
.cc-hero .cc-txt>*{animation:ccu .7s cubic-bezier(.2,.7,.2,1) both}
.cc-hero h1{animation-delay:.05s}.cc-hero .open{animation-delay:.15s}.cc-hero .sub{animation-delay:.25s}.cc-hero .date{animation-delay:.3s}.cc-act{animation-delay:.38s}
@keyframes ccu{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
.btn.pulse{animation:ccp 2.6s ease-in-out infinite}
@keyframes ccp{0%,100%{box-shadow:0 12px 24px -12px rgba(0,0,0,.5),0 0 0 0 rgba(212,168,71,.55)}60%{box-shadow:0 12px 24px -12px rgba(0,0,0,.5),0 0 0 14px rgba(212,168,71,0)}}
/* marca-texto, setas e brilhos */
.mark{background:linear-gradient(transparent 58%,rgba(212,168,71,.6) 58%) no-repeat 0 0/100% 100%;padding:0 .12em;border-radius:2px}
.t-wine .mark,.t-olive .mark{background-image:linear-gradient(transparent 58%,rgba(212,168,71,.45) 58%)}
.cc-hero .mark{background-image:linear-gradient(transparent 62%,rgba(212,168,71,.5) 62%)}
.arrow{width:100px;height:auto;overflow:visible;flex:none}
.arrow path{fill:none;stroke:var(--g);stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:0}
.t-light .arrow path{stroke:#B8913A}
.spk{width:.55em;height:.55em;fill:var(--g);display:inline-block;margin-left:.3em;vertical-align:.45em;animation:cct 2.6s ease-in-out infinite}
.spk.s2{width:.34em;height:.34em;margin-left:.1em;vertical-align:.1em;animation-delay:-1.2s}
@keyframes cct{0%,100%{opacity:.35;transform:scale(.8) rotate(0)}50%{opacity:1;transform:scale(1.15) rotate(20deg)}}
/* rede de pontos nas secoes escuras */
.net-bg{position:relative;overflow:hidden}
.net-bg::before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.55;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='420' height='320' viewBox='0 0 420 320'%3E%3Cg stroke='%23D4A847' stroke-opacity='.28' stroke-width='1' fill='none'%3E%3Cpath d='M20 60 L110 30 L190 90 L300 40 L390 100'/%3E%3Cpath d='M110 30 L130 160 L190 90'/%3E%3Cpath d='M130 160 L250 200 L300 40'/%3E%3Cpath d='M250 200 L360 250 L390 100'/%3E%3Cpath d='M40 250 L130 160'/%3E%3Cpath d='M250 200 L180 290'/%3E%3C/g%3E%3Cg fill='%23D4A847' fill-opacity='.55'%3E%3Ccircle cx='20' cy='60' r='3'/%3E%3Ccircle cx='110' cy='30' r='3.5'/%3E%3Ccircle cx='190' cy='90' r='3'/%3E%3Ccircle cx='300' cy='40' r='3.5'/%3E%3Ccircle cx='390' cy='100' r='3'/%3E%3Ccircle cx='130' cy='160' r='4'/%3E%3Ccircle cx='250' cy='200' r='3.5'/%3E%3Ccircle cx='360' cy='250' r='3'/%3E%3Ccircle cx='40' cy='250' r='3'/%3E%3Ccircle cx='180' cy='290' r='3'/%3E%3C/g%3E%3C/svg%3E");background-size:420px 320px;animation:ccn 70s linear infinite}
.net-bg>*{position:relative}
@keyframes ccn{to{background-position:420px 320px}}
/* faixas inclinadas */
.cc-bands{position:relative;height:170px;overflow:hidden;background:var(--lt)}
.cc-band{position:absolute;left:-6%;width:112%;height:62px;display:flex;align-items:center;overflow:hidden;font-family:'Montserrat',sans-serif;font-weight:900;font-size:22px;letter-spacing:.04em;text-transform:uppercase;white-space:nowrap;box-shadow:0 10px 24px -12px rgba(0,0,0,.5)}
.cc-band.b1{top:30px;transform:rotate(-2.4deg);background:var(--g);color:#2a1a05}
.cc-band.b2{top:78px;transform:rotate(2.2deg);background:#0C4A57;color:#F4F1E8}
.cc-band .trk{display:flex;width:max-content;animation:ccm 38s linear infinite}
.cc-band.b2 .trk{animation-direction:reverse;animation-duration:44s}
.cc-band .g{display:flex;flex:none}
.cc-band span{padding-right:.9em}
.cc-band i{font-style:normal;margin-left:.9em;opacity:.8}
/* comparacao de pedidos */
.cc-cmp{display:grid;gap:14px;margin:26px 0;align-items:stretch}
@media(min-width:760px){.cc-cmp{grid-template-columns:1fr 90px 1fr;gap:6px}}
.cc-cmp .ar{display:flex;align-items:center;justify-content:center}
.cc-cmp .ar .ar-v{display:block;width:44px}.cc-cmp .ar .ar-h{display:none}
@media(min-width:760px){.cc-cmp .ar .ar-v{display:none}.cc-cmp .ar .ar-h{display:block;width:90px}}
.pbox{background:#fff;border-radius:16px;padding:18px 18px 20px;box-shadow:0 18px 34px -22px rgba(15,27,61,.55);border:1px solid var(--line)}
.pbox.good{border:2px solid var(--c-olive)}
.pbox .tag{font-size:12px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--acc);margin-bottom:10px;display:flex;align-items:center;gap:8px}
.pbox .tag::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--g)}
.pbox.good .tag{color:var(--c-olive)}
.pbox .inp{background:#F4F1E6;border:1px solid var(--line);border-radius:10px;padding:12px 14px;font-weight:600;font-size:17.5px;line-height:1.4;min-height:3.9em;color:#2B2A24}
.pbox .res{margin:12px 0 0;font-size:15.5px;color:var(--muted)}
.pbox .res.wait{opacity:0;transform:translateY(6px)}
.pbox .res{transition:opacity .5s,transform .5s}
/* fotos de aula */
.cc-fig{margin:0}
.cc-fig .fr{border-radius:18px;overflow:hidden;box-shadow:0 26px 44px -26px rgba(0,0,0,.7);background:#1d1a14}
.cc-fig img{display:block;width:100%;height:auto}
.cc-fig figcaption{margin-top:10px;font-size:14.5px;font-weight:600;color:var(--muted)}
.t-wine .cc-fig figcaption,.t-olive .cc-fig figcaption{color:#E3DCC6}
.cc-split{display:grid;gap:30px;align-items:center}
@media(min-width:900px){.cc-split{grid-template-columns:.9fr 1.1fr;gap:56px}.cc-split.rev{grid-template-columns:1.1fr .9fr}.cc-split.rev .cc-fig{order:2}}
/* aulas numeradas */
.aulas{list-style:none;margin:0;padding:0;display:grid;gap:14px;counter-reset:au}
.aulas li{counter-increment:au;position:relative;background:#fff;border-radius:18px;padding:18px 20px 20px 96px;box-shadow:0 16px 30px -20px rgba(15,27,61,.5);border:1px solid var(--line)}
.aulas li::before{content:counter(au,decimal-leading-zero);position:absolute;left:18px;top:12px;font-family:'Montserrat',sans-serif;font-weight:900;font-size:48px;line-height:1;letter-spacing:-.04em;color:var(--acc)}
.aulas li:nth-child(even)::before{color:#B8913A}
.aulas .k{display:block;font-size:11.5px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:var(--c-olive);margin-bottom:2px}
.aulas h3{font-size:19px;color:var(--acc);margin-bottom:6px}
.aulas p{margin:0;font-size:16px}
/* testemunhos presos com fita */
.pin{margin:0;position:relative}
.pin img{width:100%;height:auto;display:block;border-radius:6px;box-shadow:0 18px 30px -16px rgba(0,0,0,.65);background:#fff;border:6px solid #fff}
.pin::before{content:"";position:absolute;z-index:2;top:-12px;left:50%;width:84px;height:26px;margin-left:-42px;background:rgba(233,217,172,.82);box-shadow:0 2px 5px rgba(0,0,0,.25);transform:rotate(-3deg);clip-path:polygon(2% 0,98% 6%,100% 94%,0 100%)}
.pin:nth-child(even)::before{transform:rotate(3deg)}
.cc-wall{display:grid;gap:26px;max-width:560px;margin:34px auto 20px}
.cc-wall .pin:nth-child(odd){transform:rotate(-1.2deg)}.cc-wall .pin:nth-child(even){transform:rotate(1.2deg)}
@media(min-width:760px){.cc-wall{grid-template-columns:repeat(2,1fr);max-width:640px}}
@media(min-width:1000px){.cc-wall{grid-template-columns:repeat(4,1fr);max-width:none;align-items:center}}
.cc-vids{display:grid;gap:22px;margin-bottom:10px}
@media(min-width:760px){.cc-vids{grid-template-columns:repeat(3,1fr)}}
.cc-vids video{width:100%;max-width:300px;aspect-ratio:9/16;object-fit:cover;background:#000;border-radius:16px;display:block;margin:0 auto;box-shadow:0 22px 40px -22px rgba(0,0,0,.8)}
.cc-vids figcaption{text-align:center;margin-top:8px;font-size:14px;color:#E3DCC6}
/* programacao: grade de aula */
.cc-sched{list-style:none;margin:30px 0 0;padding:0 0 0 0;position:relative}
.cc-sched::before{content:"";position:absolute;left:11px;top:6px;bottom:10px;width:3px;background:rgba(15,27,61,.16);border-radius:2px}
.cc-sched::after{content:"";position:absolute;left:11px;top:6px;width:3px;height:calc((100% - 16px)*var(--p,1));background:var(--g);border-radius:2px}
.cc-sched li{position:relative;display:grid;grid-template-columns:78px 1fr;gap:14px;padding:0 0 24px 40px;align-items:start}
.cc-sched li::before{content:"";position:absolute;left:3px;top:5px;width:19px;height:19px;border-radius:50%;background:var(--g);border:3px solid var(--lt);box-shadow:0 0 0 2px var(--g)}
.cc-sched .h{font-family:'Montserrat',sans-serif;font-weight:900;font-size:24px;line-height:1.1;color:var(--acc);letter-spacing:-.02em}
.cc-sched li>span:last-child{font-size:17.5px;line-height:1.45;padding-top:2px}
.js .cc-sched li:not(.on)::before{background:var(--lt);box-shadow:0 0 0 2px rgba(15,27,61,.3)}
.js .cc-sched li:not(.on){opacity:.55}
.cc-sched li{transition:opacity .4s}
.cc-sched li::before{transition:background .3s,box-shadow .3s}
/* entradas na rolagem */
@media(prefers-reduced-motion:no-preference){
.js .cc-rv{opacity:0;transform:translateY(24px);transition:opacity .65s ease,transform .65s cubic-bezier(.2,.7,.2,1);transition-delay:calc(var(--d,0)*90ms)}
.js .cc-rv.in{opacity:1;transform:none}
.js .cc-anim.mark{background-size:0 100%}
.js .cc-anim.mark.in{background-size:100% 100%;transition:background-size .9s ease .35s}
.js .cc-anim.arrow path{stroke-dashoffset:1}
.js .cc-anim.arrow.in path{stroke-dashoffset:0;transition:stroke-dashoffset 1s ease .2s}
.js .cc-anim.arrow.in path:nth-child(2){transition-delay:.95s}
}
body.cap section.cc-hero{padding:0}
@media(max-width:1023px){
body.cap-c{--w:min(100vw,520px)}
.cc-grid{display:block;padding:0 20px;min-height:0;max-width:680px}
.cc-pic{position:absolute;left:50%;top:0;transform:translateX(-50%);height:auto;width:var(--w);aspect-ratio:710/960;z-index:0}
.cc-pic .ph{-webkit-mask-image:linear-gradient(180deg,#000 0,#000 52%,transparent 96%),linear-gradient(90deg,transparent 0,#000 24%,#000 80%,transparent 100%);-webkit-mask-composite:source-in;mask-image:linear-gradient(180deg,#000 0,#000 52%,transparent 96%),linear-gradient(90deg,transparent 0,#000 24%,#000 80%,transparent 100%);mask-composite:intersect}
.cc-txt{padding:calc(var(--w)*1.04) 0 34px;display:flex;flex-direction:column}
.cc-hero .kicker{position:absolute;top:12px;left:0;right:0;font-size:10.5px;line-height:1.4;text-shadow:0 1px 8px rgba(0,0,0,.7);margin:0}
.cc-hero h1{font-size:clamp(30px,8.6vw,52px)}
.cc-hero .open{font-size:clamp(17px,4.8vw,24px)}
.cc-act{display:block}
.cc-hero .btn{display:block;width:100%;flex:none}
.cc-hero .price{display:block;margin-top:20px;width:100%}
.cc-txt{position:relative;z-index:2}
.bal{font-size:12.5px;padding:8px 11px;max-width:44%}
.bal.b1{right:2%;top:11%;min-width:0;max-width:42%}
.bal.b2{left:1%;top:17%;max-width:31%;font-size:11.5px;padding:7px 9px}
.bal.b3{left:1%;top:38%;max-width:31%;font-size:11.5px;padding:7px 9px}
.bal small{font-size:9px}
}
@media(max-width:767px){
.cc-ann{font-size:12px}
.cc-band{font-size:18px;height:54px}
.aulas li{padding:16px 16px 18px 92px}
body.cap-c h2{font-size:clamp(30px,8.6vw,42px)}
}
`;

const SCRIPT_C = `<script>
(function(){
  var root=document.documentElement;
  if(!root.classList.contains('js'))return; // sem animacao: todo o conteudo ja esta visivel
  var $=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s));};
  // entradas na rolagem
  var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});},{threshold:0.12,rootMargin:'0px 0px -6% 0px'});
  $('[data-rv]').forEach(function(el,i){el.style.setProperty('--d',String(i%3));el.classList.add('cc-rv');io.observe(el);});
  $('.mark,.arrow').forEach(function(el){el.classList.add('cc-anim');if(el.closest('.cc-hero')){setTimeout(function(){el.classList.add('in');},700);}else io.observe(el);});
  // texto sendo digitado
  function type(el,txt,cb,speed){
    el.textContent='';var c=document.createElement('span');c.className='cur';el.appendChild(c);
    var i=0;(function step(){if(i<txt.length){c.insertAdjacentText('beforebegin',txt.charAt(i++));setTimeout(step,speed||34);}else if(cb)cb();})();
  }
  // balao do hero
  var hb=document.getElementById('hero-type');
  if(hb){var t=hb.getAttribute('data-text');setTimeout(function(){type(hb,t,null,55);},900);}
  // comparacao de pedidos
  var cmp=document.getElementById('cmp');
  if(cmp){
    var a=document.getElementById('cmp-a'),b=document.getElementById('cmp-b'),ra=document.getElementById('cmp-ra'),rb=document.getElementById('cmp-rb');
    var ta=a.textContent,tb=b.textContent,started=false;
    var cio=new IntersectionObserver(function(es){es.forEach(function(en){
      if(en.isIntersecting&&!started){started=true;cio.disconnect();
        ra.classList.add('wait');rb.classList.add('wait');
        type(a,ta,function(){ra.classList.remove('wait');type(b,tb,function(){rb.classList.remove('wait');},26);},40);
      }});},{threshold:0.45});
    cio.observe(cmp);
  }
  // linha do tempo que se preenche
  var sc=document.getElementById('sched');
  if(sc){
    var lis=$('li',sc),tick=false;
    function upd(){tick=false;var r=sc.getBoundingClientRect(),vh=innerHeight,line=vh*0.62;
      var p=Math.max(0,Math.min(1,(line-r.top)/r.height));sc.style.setProperty('--p',p.toFixed(3));
      lis.forEach(function(li){var lr=li.getBoundingClientRect();li.classList.toggle('on',lr.top+10<line);});}
    function req(){if(!tick){tick=true;requestAnimationFrame(upd);}}
    addEventListener('scroll',req,{passive:true});addEventListener('resize',req);upd();
  }
})();
</script>`;

export function buildCaptureC() {
  const h = head({ title: TITLE, description: DESC })
    .replace('<body>', '<body class="cap cap-c">')
    .replace('</style>', CSS_C + '</style>');
  const video = (k, n) => `<figure style="margin:0" data-rv><video controls playsinline preload="none" poster="/cp-le02/img/feedback-video-${k}.webp" src="${CDN}${k}.mp4" aria-label="Depoimento da ${n}"></video><figcaption>${n}</figcaption></figure>`;
  return `${h}
<div class="cc-ann" role="region" aria-label="${ANN}"><div class="trk">${annGroup(false)}${annGroup(true)}</div></div>
<main>
<section class="cc-hero"><svg class="net" aria-hidden="true" width="100%" height="100%"><defs><pattern id="np" width="260" height="200" patternUnits="userSpaceOnUse"><g stroke="#D4A847" stroke-opacity=".2" fill="none"><path d="M10 40 L80 20 L140 70 L220 30 L250 90"/><path d="M80 20 L96 120 L140 70"/><path d="M96 120 L180 150 L220 30"/></g><g fill="#D4A847" fill-opacity=".45"><circle cx="10" cy="40" r="2.5"/><circle cx="80" cy="20" r="3"/><circle cx="140" cy="70" r="2.5"/><circle cx="220" cy="30" r="3"/><circle cx="96" cy="120" r="3.5"/><circle cx="180" cy="150" r="3"/></g></pattern></defs><rect width="100%" height="100%" fill="url(#np)"/></svg>
  <div class="cc-grid">
    <div class="cc-txt">
      <div class="kicker">Imersão Atraia Pacientes com IA · domingo, 13/12 · das 14h às 17h · ao vivo</div>
      <h1>Imersão <span class="mark">Atraia Pacientes</span> com IA</h1>
      <p class="open">${d.abertura}</p>
      <p class="sub">Aprenda a atrair pacientes e clientes que pagam o valor da sua sessão, usando a IA a seu favor.</p>
      <p class="date">Domingo, 13/12, das 14h às 17h, ao vivo.</p>
      <div class="cc-act">
        <a class="btn pulse" href="#oferta" data-buy="hero">${CTA}</a>
        ${priceCard}
      </div>
      ${garantiaLinha}
      <p class="rec">Ao vivo, domingo, 13/12. Não pode nesse horário? Adicione o Kit conteúdo sem cara de IA, com acesso vitalício à gravação, na hora da compra.</p>
      <p class="micro">Ao vivo com a Nathália Andrade, psicóloga.</p>
    </div>
    <div class="cc-pic">
      <div class="ph">${img('nathalia-c-hero', 'Nathália Andrade dando aula ao vivo', { eager: true, w: 710, w2: 480 })}</div>
      <div class="bal b1"><small>Pedido</small><span id="hero-type" data-text="faz um post sobre ansiedade.">faz um post sobre ansiedade.</span></div>
      <div class="bal b2"><small>Pedido genérico</small>um texto que serve para qualquer pessoa.</div>
      <div class="bal b3"><small>Pedido com contexto</small>um texto que só você escreveria.</div>
    </div>
  </div>
</section>

<section class="alt t-light"><div class="wrap">
  <h2 data-rv>Você já pensou alguma dessas frases?${sparkle}</h2>
  <ul class="pains">${d.dores.map((t) => `<li>${t}</li>`).join('')}</ul>
  <p class="close-line">Se você se viu em alguma delas, essa tarde foi pensada para você.</p>
  ${buy('dores')}
</div></section>

${bands}

<section class="t-olive net-bg"><div class="wrap">
  <h2 style="text-align:center" data-rv>O que as alunas dizem depois de aplicar o que aprenderam.${sparkle}</h2>
  <div class="cc-vids">${video('juliana', 'Juliana')}${video('ronisy', 'Ronisy')}${video('camila', 'Camila')}</div>
  <div class="cc-wall">${[1, 2, 3, 4].map((i) => `<figure class="pin" data-rv><img src="/cp-le02/img/feedback-print-${i}.webp" alt="Print de feedback de aluna ${i}" loading="lazy"></figure>`).join('')}</div>
  <p class="aviso">Resultados variam de pessoa para pessoa e não são garantidos.</p>
</div></section>

<section class="alt t-light"><div class="wrap narrow">
  <h2 data-rv>${d.problemaTitulo}${sparkle}</h2>
  <p>A IA cria conteúdo em minutos. Mas conteúdo com cara de IA afasta o paciente e enfraquece o seu posicionamento. A diferença está em como você usa.</p>
  <p>O mesmo pedido, dois resultados. Sem contexto, o texto serve para qualquer psicóloga. Com contexto, só você escreveria.</p>
  <div class="cc-cmp" id="cmp">
    <div class="pbox"><div class="tag">Pedido genérico</div><div class="inp" id="cmp-a">faz um post sobre ansiedade.</div><p class="res" id="cmp-ra"><strong>Resultado:</strong> um texto que serve para qualquer pessoa.</p></div>
    <div class="ar">${arrowRight}${arrowDown}</div>
    <div class="pbox good"><div class="tag">Pedido com contexto</div><div class="inp" id="cmp-b">o seu público, o seu jeito de falar e o seu limite como profissional.</div><p class="res" id="cmp-rb"><strong>Resultado:</strong> um texto que só você escreveria.</p></div>
  </div>
  <p>Na imersão, eu mostro a diferença ao vivo.</p>
  <p><strong>Foque em atender. <span class="mark">A IA ajuda você a ser encontrada.</span></strong> Ser boa no atendimento é o começo. Ser encontrada por quem pode pagar é o próximo passo.</p>
</div></section>

<section class="t-wine net-bg"><div class="wrap narrow">
  <h2 data-rv>Dezembro é o mês de decidir janeiro${sparkle}</h2>
  <p>Seu janeiro pode começar organizado. Comece 2027 já captando pacientes e clientes. Dezembro ainda dá tempo de decidir como o ano começa, e quem aprende antes do fim do ano chega em janeiro sabendo o que postar.</p>
</div></section>

<section class="alt t-light"><div class="wrap">
  <div class="cc-split">
    ${photoFig('nathalia-c-aula1', 'Nathália Andrade explicando com a apresentação ao fundo', 'Na imersão, eu mostro a diferença ao vivo.', { w: 800, w2: 480 })}
    <div>
      <h2 data-rv>O que você leva em uma tarde${sparkle}</h2>
      <ol class="aulas">${aulas.map(([t, p], i) => `<li data-rv><span class="k">Aula ${i + 1}</span><h3>${t}</h3><p>${p}</p></li>`).join('')}</ol>
    </div>
  </div>
</div></section>

<section class="t-olive net-bg"><div class="wrap narrow">
  <h2 data-rv>Não pode ao vivo?${sparkle}</h2>
  <p>Se o horário não funciona para você, adicione o Kit conteúdo sem cara de IA na hora da compra:</p>
  <ul class="kit"><li>o seu perfil pronto para a IA escrever como você</li><li>pedidos prontos para criar conteúdo em minutos</li><li>acesso vitalício à gravação da imersão de R$247,97 por R$97,97.</li></ul>
  <p>O ingresso sozinho dá acesso à aula ao vivo, sem a gravação.</p>
</div></section>

<section class="alt t-light"><div class="wrap narrow">
  <h2 data-rv>Quantos pacientes ou clientes você precisa?${sparkle}</h2>
  <div class="calc">
    <div><label for="c-meta">Quanto quer fechar por mês (R$)</label><input id="c-meta" type="number" inputmode="decimal" min="0" value="6000"></div>
    <div><label for="c-sessao">Valor da sua sessão (R$)</label><input id="c-sessao" type="number" inputmode="decimal" min="0" value="150"></div>
    <div><label for="c-freq">Sessões por paciente no mês</label><select id="c-freq"><option value="4">Semanal (4 sessões)</option><option value="2">Quinzenal (2 sessões)</option><option value="1">Mensal (1 sessão)</option></select></div>
    <div class="out" id="c-out" aria-live="polite"></div>
    <p class="note">Exemplo ilustrativo. Cada pessoa tem a sua meta e o seu valor de sessão.</p>
  </div>
  <div style="margin-top:24px">${buy('calculadora')}</div>
</div></section>

<section class="t-wine net-bg"><div class="wrap narrow">
  <h2 data-rv>Eu não vou te ensinar a ter agenda cheia. Eu não desejo isso para você.${sparkle}</h2>
  <p>Desejo que você atenda quem você quer atender, no seu ritmo, pelo valor que sustenta o seu trabalho. Isso começa em ser encontrada por quem pode pagar o valor da sua sessão, com um conteúdo que tem a sua cara.</p>
  <p>É possível cobrar R$300 por sessão. É possível chegar a 5, 10, 15 mil por mês com atendimentos particulares. Essas são possibilidades que existem na nossa profissão, e a imersão não promete esse número para ninguém. O que ela entrega é um caminho e um plano.</p>
</div></section>

<section class="alt t-light"><div class="wrap">
  <div class="cc-split rev">
    ${photoFig('nathalia-c-aula2', 'Alunas acompanhando a aula com cadernos na mesa', 'Foque em atender. A IA ajuda você a ser encontrada.', { w: 800, w2: 480 })}
    <div>
      <h2 data-rv>Para quem é${sparkle}</h2>
      <p>É para você que atende e quer cobrar melhor, e também para quem está começando e quer entender o caminho antes de seguir sozinha. Vale para psicólogas e terapeutas, de qualquer abordagem, que já postam ou ainda não.</p>
      <p>Não é para quem busca fórmula mágica nem promessa de número, e nem para quem não pretende aplicar o que aprender.</p>
    </div>
  </div>
</div></section>

${bands}

<section class="t-olive net-bg"><div class="wrap">
  <div class="bio">
    <div class="pic"><img src="/cp-le02/img/nathalia-c-hero-710.webp" srcset="/cp-le02/img/nathalia-c-hero-480.webp 480w, /cp-le02/img/nathalia-c-hero-710.webp 710w" sizes="(min-width:800px) 400px, 92vw" width="710" height="960" alt="Nathália Andrade, psicóloga" loading="lazy" style="width:100%;height:auto;display:block"></div>
    <div>
      <div class="kicker">Quem conduz</div>
      <h2 style="margin-top:8px">Nathália Andrade</h2>
      <p><strong>Psicóloga</strong></p>
      <ul>
        <li>Especialização em TCC</li>
        <li>Cursando MBA na USP em Gestão de Negócios Digitais e Inteligência Artificial</li>
        <li>Mais de seis anos no digital</li>
        <li>Mais de 1.500 alunas</li>
      </ul>
      <p>Trabalhei em uma loja de semijoias durante a graduação, me formei na pandemia e comecei a aparecer no Instagram antes de me sentir pronta. Quando os atendimentos particulares passaram a pagar mais do que o meu salário, deixei o emprego.</p>
    </div>
  </div>
</div></section>

<section class="alt t-light"><div class="wrap">
  <div class="cc-split">
    ${photoFig('nathalia-c-aula3', 'Nathália Andrade ensinando para as alunas', 'A sua primeira semana de conteúdo, feita ao vivo.', { w: 800, w2: 480 })}
    <div>
      <h2 data-rv>Programação${sparkle}</h2>
      <p><strong>Domingo, 13/12, das 14h às 17h, ao vivo.</strong></p>
      <ul class="cc-sched" id="sched">${sched.map(([h, t]) => `<li><span class="h">${h}</span><span>${t}</span></li>`).join('')}</ul>
    </div>
  </div>
</div></section>

<section id="oferta" class="t-wine net-bg"><div class="wrap narrow">
  <div class="offer">
    <h2 style="margin-bottom:6px">Ingresso: R$19,97 no ${lotePart}.</h2>
    <h3>O que o ingresso inclui</h3>
    <p>A imersão ao vivo, os exercícios durante a aula, a sua primeira semana de conteúdo feita ao longo da tarde e o link de acesso enviado por e-mail depois da compra.</p>
    <h3>Não pode ao vivo?</h3>
    <p>Se o horário não funciona para você, adicione o Kit conteúdo sem cara de IA na hora da compra:</p>
    <ul class="kit"><li>o seu perfil pronto para a IA escrever como você</li><li>pedidos prontos para criar conteúdo em minutos</li><li>acesso vitalício à gravação da imersão de R$247,97 por R$97,97.</li></ul>
    <p>O ingresso sozinho dá acesso à aula ao vivo, sem a gravação.</p>
    <div class="seals"><span class="seal">Garantia: 7 dias, pela Hotmart</span><span class="seal">Pagamento seguro pela Hotmart</span></div>
    <div style="margin-top:18px"><a class="btn pulse" href="#oferta" data-buy="oferta">${CTA}</a></div>
  </div>
</div></section>

<section class="alt t-light"><div class="wrap narrow faq">
  <h2 data-rv>Perguntas frequentes${sparkle}</h2>
  ${d.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n  ')}
</div></section>

<section class="final t-olive net-bg"><div class="wrap narrow">
  <h2>Domingo, 13/12, <span class="hl">das 14h às 17h.</span>${sparkle}</h2>
  <p>${d.fechamento}</p>
  <a class="btn pulse" href="#oferta" data-buy="fechamento">${CTA}</a>
  <p class="under">Garantia de 7 dias · Pagamento seguro pela Hotmart</p>
  <div class="price"><div class="l">Ingresso</div><div class="v">R$19,97<span class="t">${LOTE}</span></div></div>
</div></section>
</main>
<div class="bar" id="bar" aria-hidden="true"><div class="p"><small>Ingresso</small><b>R$19,97</b></div><a class="btn" href="#oferta" data-buy="barra" data-bar tabindex="-1">${CTA}</a></div>
${FOOTER}
${WA_BUTTON}
${captureScript()}
${SCRIPT_C}
</body>
</html>
`;
}
