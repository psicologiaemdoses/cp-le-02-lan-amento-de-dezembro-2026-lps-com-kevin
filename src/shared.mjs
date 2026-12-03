import { CONFIG } from './config.mjs';

export const CSS = `
:root{--bg:#FAF7F0;--bg2:#F1EEE0;--card:#FFFDF8;--line:#E5DDC8;--ink:#2B2A24;--muted:#5E5B50;
--olive:#5B6B3A;--olive-d:#3E4A27;--wine:#6E1F2F;--wine-d:#521523;--gold:#B8913A;--gold-d:#9A7829;--gold-l:#E9D9AC;}
*{box-sizing:border-box}
html{overflow-x:clip;scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font-family:'Inter',system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:17px;line-height:1.6;-webkit-font-smoothing:antialiased}
img,svg{max-width:100%}
h1,h2,h3{font-family:'Montserrat',system-ui,sans-serif;font-weight:900;line-height:1.12;margin:0;color:var(--olive-d);letter-spacing:-.01em}
em.hl,.hl{font-style:normal;font-weight:700;color:var(--wine);letter-spacing:0}
.wrap{width:100%;max-width:1040px;margin:0 auto;padding:0 20px}
.narrow{max-width:760px}
section{padding:56px 0}
section.alt{background:var(--bg2)}
.kicker{font-size:12.5px;font-weight:600;letter-spacing:.09em;text-transform:uppercase;color:var(--olive)}
h2{font-size:clamp(26px,5.6vw,38px);margin-bottom:22px}
p{margin:0 0 14px}
.btn{display:block;width:100%;text-align:center;text-decoration:none;font-family:'Montserrat',sans-serif;font-weight:800;font-size:17px;line-height:1.25;padding:18px 24px;border-radius:12px;background:var(--gold);color:#241a05;border:2px solid var(--gold-d);box-shadow:0 2px 0 var(--gold-d);cursor:pointer;transition:transform .15s,background .15s}
.btn:hover{background:#C49D43;transform:translateY(-1px)}
.btn:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid var(--wine);outline-offset:3px}
@media(min-width:640px){.btn{display:inline-block;width:auto;min-width:340px}}
.under{font-size:14.5px;color:var(--muted);margin-top:12px}
.rec{font-size:15px;color:var(--ink);background:var(--card);border:1px solid var(--line);border-left:4px solid var(--olive);border-radius:10px;padding:12px 14px;margin-top:16px}
.price{display:inline-block;background:var(--card);border:2px solid var(--gold);border-radius:14px;padding:16px 22px;margin:22px 0 4px}
.price .l{font-size:13px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--olive)}
.price .v{font-family:'Montserrat';font-weight:900;font-size:38px;color:var(--wine);line-height:1.1}
.price .t{display:inline-block;margin-left:8px;font-size:12.5px;font-weight:700;background:var(--gold-l);color:#5a4210;border-radius:6px;padding:3px 8px;vertical-align:middle}
.price .s{font-size:14px;color:var(--muted);margin-top:4px}
.micro{font-size:14.5px;color:var(--muted);margin-top:10px}
.hero{padding:44px 0 56px}
.hero .grid{display:grid;gap:30px}
@media(min-width:900px){.hero .grid{grid-template-columns:1.15fr .85fr;align-items:center;gap:48px}}
.hero .open{font-style:normal;font-weight:600;color:var(--wine);font-size:clamp(21px,4.6vw,28px);line-height:1.3;margin:14px 0 16px}
.hero h1{font-size:clamp(34px,8.4vw,58px);margin-bottom:16px}
.hero .sub{font-size:clamp(18px,3.6vw,21px);color:var(--ink);margin-bottom:12px}
.hero .date{font-weight:700;color:var(--olive-d);margin-bottom:22px}
.ph{border:2px dashed var(--olive);background:repeating-linear-gradient(135deg,#F3F0E3,#F3F0E3 12px,#ECE8D5 12px,#ECE8D5 24px);border-radius:16px;display:flex;align-items:center;justify-content:center;text-align:center;padding:18px;color:var(--olive-d);font-size:14px;font-weight:600;min-height:220px}
.ph.photo{aspect-ratio:16/10;min-height:0;width:100%;max-height:260px}
@media(min-width:800px){.ph.photo{aspect-ratio:4/5;max-height:none}}
.pic{border-radius:16px;overflow:hidden;width:100%;max-width:360px;margin:0 auto;aspect-ratio:4/5;background:var(--bg2);box-shadow:0 10px 28px rgba(62,74,39,.18)}
.pic img{width:100%;height:100%;object-fit:cover;object-position:50% 18%;display:block}
@media(min-width:800px){.pic{max-width:none}}
.ph.video{aspect-ratio:9/16;min-height:0;width:100%;max-width:300px;margin:0 auto}
.ph.print{aspect-ratio:3/4;min-height:0}
.pains{list-style:none;margin:0 0 26px;padding:0;display:grid;gap:12px}
.pains li{background:var(--card);border:1px solid var(--line);border-left:5px solid var(--wine);border-radius:10px;padding:16px 18px;font-style:normal;font-weight:600;font-size:19px;line-height:1.4;color:var(--ink)}
.close-line{font-weight:600;color:var(--olive-d);margin-bottom:22px}
.videos{display:grid;gap:22px;margin-bottom:28px}
.videos figcaption{font-size:14px;color:var(--muted);text-align:center;margin-top:8px}
.videos video{width:100%;max-width:300px;aspect-ratio:9/16;object-fit:cover;background:#000;border-radius:16px;display:block;margin:0 auto}
.kit{list-style:none;margin:6px 0 14px;padding:0;display:grid;gap:8px}
.kit li{position:relative;padding-left:28px;line-height:1.45}
.kit li::before{content:'✓';position:absolute;left:0;top:0;font-weight:800;color:var(--g,#D4A847)}
.prints{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;max-width:560px;margin:0 auto 20px;align-items:start}
.prints img{width:100%;height:auto;border-radius:14px;display:block;background:#fff}
@media(max-width:559px){.prints{grid-template-columns:1fr}}
@media(min-width:900px){.prints{grid-template-columns:repeat(4,1fr);max-width:none;align-items:center;gap:16px}}
@media(min-width:760px){.videos{grid-template-columns:repeat(3,1fr)}}
.aviso{font-size:14px;color:var(--muted);text-align:center}
.split{display:grid;gap:14px;margin:22px 0}
@media(min-width:700px){.split{grid-template-columns:1fr 1fr}}
.split .box{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:20px}
.split .box.good{border:2px solid var(--olive)}
.split .tag{font-size:12.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--wine);margin-bottom:8px}
.split .good .tag{color:var(--olive)}
.split .req{font-style:normal;font-weight:600;font-size:18px;margin-bottom:10px}
.split .res{font-size:15.5px;color:var(--muted);margin:0}
.cards{display:grid;gap:14px}
@media(min-width:700px){.cards.two{grid-template-columns:1fr 1fr}}
.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:20px}
.card h3{font-size:19px;margin-bottom:8px;color:var(--wine)}
.card p{margin:0;font-size:16px}
.calc{background:var(--card);border:2px solid var(--olive);border-radius:16px;padding:22px;display:grid;gap:16px;max-width:620px}
.calc label{display:block;font-weight:600;font-size:15px;margin-bottom:6px;color:var(--olive-d)}
.calc input,.calc select{width:100%;font:inherit;font-size:17px;padding:13px 14px;border:1.5px solid var(--line);border-radius:10px;background:#fff;color:var(--ink)}
.calc .out{background:var(--bg2);border-radius:12px;padding:16px 18px;font-size:19px}
.calc .out b{font-family:'Montserrat';font-weight:900;font-size:34px;color:var(--wine);margin:0 4px}
.calc .note{font-size:14px;color:var(--muted);margin:0}
.bio{display:grid;gap:26px}
@media(min-width:800px){.bio{grid-template-columns:.8fr 1.2fr;align-items:center;gap:44px}}
.bio ul{padding-left:20px;margin:12px 0 16px}
.bio li{margin-bottom:6px}
.sched{list-style:none;padding:0;margin:14px 0 0;display:grid;gap:10px}
.sched li{display:grid;grid-template-columns:76px 1fr;gap:12px;background:var(--card);border:1px solid var(--line);border-radius:10px;padding:13px 16px}
.sched .h{font-family:'Montserrat';font-weight:800;color:var(--wine)}
.offer{background:var(--card);border:2px solid var(--gold);border-radius:18px;padding:26px 22px}
.offer h3{font-size:20px;margin:18px 0 6px;color:var(--wine)}
.seals{display:flex;flex-wrap:wrap;gap:10px;margin:18px 0 6px}
.seal{font-size:14px;font-weight:600;color:var(--olive-d);background:var(--bg2);border:1px solid var(--line);border-radius:8px;padding:7px 12px}
.faq details{background:var(--card);border:1px solid var(--line);border-radius:12px;margin-bottom:10px;padding:0}
.faq summary{cursor:pointer;font-weight:700;padding:16px 18px;list-style:none;color:var(--olive-d)}
.faq summary::-webkit-details-marker{display:none}
.faq summary::after{content:'+';float:right;font-size:22px;line-height:1;color:var(--wine)}
.faq details[open] summary::after{content:'\\2212'}
.faq details p{padding:0 18px 16px;margin:0;color:var(--ink)}
.final{background:var(--olive-d);color:#F7F3E6;text-align:left}
.final h2{color:#fff}
.final .hl{color:var(--gold-l)}
.final .price{background:#FFFDF8}
.final .under,.final .micro{color:#E8E3CF}
footer{padding:28px 0 90px;font-size:14px;color:var(--muted);text-align:center;border-top:1px solid var(--line)}
.wa{position:fixed;right:16px;bottom:16px;width:56px;height:56px;border-radius:16px;background:var(--olive-d);display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,.25);z-index:50;transition:opacity .2s,transform .2s}
.wa svg{width:30px;height:30px;fill:#fff}
.wa.hide{opacity:0;pointer-events:none;transform:translateY(10px)}
.toast{position:fixed;left:50%;bottom:90px;transform:translateX(-50%) translateY(20px);background:var(--ink);color:#fff;padding:12px 18px;border-radius:10px;font-size:15px;opacity:0;pointer-events:none;transition:all .25s;z-index:60;max-width:90vw;text-align:center}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}
@media(min-width:1024px){
.cap-hero{position:relative;min-height:100svh;padding:clamp(24px,5vh,64px) 0;display:flex;align-items:center;overflow:hidden}
.cap-hero .grid{width:90%;max-width:1440px;padding:0;margin:0 auto;display:block}
.cap-hero .hero-txt{container-type:inline-size;width:58%;padding-right:clamp(24px,3vw,56px);display:grid;grid-template-columns:minmax(310px,400px) auto;column-gap:clamp(14px,1.6vw,24px);justify-content:start;align-content:center;position:relative;z-index:2}
.cap-hero .kicker{grid-column:1/-1;white-space:nowrap;font-size:clamp(11px,2cqw,13px);letter-spacing:.06em;margin:0}
.cap-hero .open{grid-column:1/-1;font-size:clamp(19px,min(4.2cqw,3.6vh),30px);line-height:1.28;margin:clamp(8px,1.8vh,18px) 0 clamp(6px,1.4vh,14px);text-wrap:balance}
.cap-hero h1{grid-column:1/-1;font-size:clamp(32px,min(8.1cqw,8.6vh),72px);line-height:1.08;margin:0 0 clamp(8px,1.8vh,18px);text-wrap:balance}
.cap-hero .sub{grid-column:1/-1;font-size:clamp(16px,min(3.1cqw,2.7vh),21px);line-height:1.5;margin:0 0 clamp(4px,1vh,10px);max-width:34em}
.cap-hero .date{grid-column:1/-1;font-size:clamp(15px,2.4vh,17px);margin:0 0 clamp(10px,2.2vh,22px)}
.cap-hero .btn{grid-column:1;grid-row:6;align-self:center;display:block;width:100%;min-width:0;max-width:400px;border:0;border-radius:14px;padding:clamp(13px,2.1vh,19px) clamp(16px,2vw,28px);font-size:clamp(15px,2.1vh,17px);box-shadow:0 10px 24px -10px rgba(154,120,41,.55)}
.cap-hero .btn:hover{transform:translateY(-1px);box-shadow:0 14px 26px -10px rgba(154,120,41,.6)}
.cap-hero .under{grid-column:1/-1;grid-row:7;font-size:15px;margin:clamp(8px,1.4vh,14px) 0 0}
.cap-hero .price{grid-column:2;grid-row:6;align-self:center;margin:0;padding:clamp(8px,1.5vh,14px) clamp(14px,1.4vw,20px);border:1px solid var(--line);border-radius:16px;box-shadow:0 10px 28px -14px rgba(62,74,39,.28);width:max-content;max-width:300px}
.cap-hero .price .l{font-size:12px;line-height:1.3}
.cap-hero .price .v{font-size:clamp(26px,min(2.4vw,4.6vh),36px);white-space:nowrap}
.cap-hero .price .s{font-size:15px;line-height:1.35;margin-top:2px}
.cap-hero .rec{grid-column:1/-1;font-size:15px;line-height:1.5;color:var(--muted);background:none;border:0;border-left:2px solid rgba(91,107,58,.4);border-radius:0;padding:2px 0 2px 14px;margin:clamp(12px,2.4vh,24px) 0 0;max-width:40em}
.cap-hero .micro{grid-column:1/-1;font-size:15px;margin:clamp(6px,1.2vh,12px) 0 0}
@media(max-width:1199px){.cap-hero .hero-txt{grid-template-columns:minmax(240px,400px) auto}.cap-hero .price{max-width:250px}}
.cap-hero .pic{position:absolute;z-index:1;top:0;right:0;bottom:0;left:auto;width:calc(.42*min(90vw,1440px) + (100vw - min(90vw,1440px))/2);max-width:none;margin:0;aspect-ratio:auto;border-radius:0;box-shadow:none;background:var(--hb)}
.cap-hero .pic img{object-position:50% 28%}
.cap-hero .pic::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,rgb(var(--hb-rgb)) 0%,rgba(var(--hb-rgb),.88) 7%,rgba(var(--hb-rgb),.45) 18%,rgba(var(--hb-rgb),0) 36%)}
}

/* tema de cores (todas as larguras) */
body.cap{--hb:#351913;--hb-rgb:53,25,19;--g:#D4A847;--cream:#F6EFDD;--c-wine:#6B3F28;--c-olive:#34201A;--acc:#8A5A3B;--h2c:#3A2218;--lt:#F7F0E6}
body.cap-b{--hb:#581420;--hb-rgb:88,20,32;--c-wine:#6E1F2F;--c-olive:#3E4A27;--acc:#6E1F2F;--h2c:#3E4A27;--lt:#F1F2E4}
body.cap section.t-light{background:var(--lt);color:var(--ink)}
body.cap section.t-wine{background:var(--c-wine);color:var(--cream)}
body.cap section.t-olive{background:var(--c-olive);color:var(--cream)}
body.cap .t-light h2{color:var(--h2c)}
body.cap .t-light .hl,body.cap .t-light .sched .h,body.cap .card h3{color:var(--acc)}
body.cap .t-wine h2,body.cap .t-olive h2{color:#fff}
body.cap .t-wine .hl,body.cap .t-olive .hl{color:#E6C46A}
body.cap .t-wine .kicker,body.cap .t-olive .kicker{color:#E6C46A}
body.cap .t-wine .aviso,body.cap .t-olive .aviso,body.cap .t-wine figcaption,body.cap .t-olive figcaption,body.cap .t-olive .under,body.cap .t-olive .micro{color:#E3DCC6}
body.cap .t-olive .ph,body.cap .t-wine .ph{border-color:rgba(255,255,255,.4);background:rgba(255,255,255,.07);color:var(--cream)}
body.cap .card,body.cap .box,body.cap .calc,body.cap .offer,body.cap .price{color:var(--ink)}
body.cap .offer h2{color:var(--h2c)}
body.cap .offer h3,body.cap .price .v{color:var(--acc)}
body.cap .pains li{background:var(--c-wine);color:#FBF6E9;border:0}
body.cap .pains li:nth-child(even){background:var(--c-olive)}
body.cap .btn{background:var(--g);color:#241a05;border:0;border-radius:14px;box-shadow:0 12px 24px -12px rgba(0,0,0,.5)}
body.cap .btn:hover{background:#DDB554}
body.cap .btn:focus-visible,body.cap a:focus-visible{outline:3px solid #fff;outline-offset:3px;box-shadow:0 0 0 6px var(--c-wine)}
body.cap .t-light a:focus-visible{outline-color:var(--c-wine);box-shadow:none}
body.cap .price .l,body.cap .seal,body.cap .calc label,body.cap .close-line,body.cap .faq summary,body.cap .split .good .tag{color:var(--h2c)}
body.cap .faq summary::after,body.cap .split .tag{color:var(--acc)}
body.cap .wa{background:var(--c-olive)}
body.cap .calc .out b,body.cap .split .tag{color:var(--acc)}
body.cap .t-light .kicker{color:var(--acc)}
.cap-hero{--ty:-.08;--ts:.84;--ph:1.22;background:var(--hb);color:var(--cream)}
body.cap-b .cap-hero{--ty:.03;--ts:.68;--ph:1.12;background:linear-gradient(180deg,#414C29 0%,#414C29 42%,#6E1F2F 80%)}
body.cap-b .cap-hero .pic{background:transparent}
@media(min-width:1024px){body.cap-b .cap-hero{background:linear-gradient(180deg,#414C29 0,#414C29 40%,#6E1F2F 68%)}body.cap-b .cap-hero .pic::after{display:none}body.cap-b .cap-hero .pic{-webkit-mask-image:linear-gradient(90deg,transparent 0,rgba(0,0,0,.55) 12%,#000 34%),linear-gradient(180deg,#000 0,#000 48%,transparent 80%);-webkit-mask-composite:source-in;mask-image:linear-gradient(90deg,transparent 0,rgba(0,0,0,.55) 12%,#000 34%),linear-gradient(180deg,#000 0,#000 48%,transparent 80%);mask-composite:intersect}}
.cap-hero .kicker{color:#E9D9AC}
.cap-hero h1{color:#FBF6E9}
.cap-hero .open{color:var(--g)}
.cap-hero .sub{color:#F3EBD7}
.cap-hero .date{color:#fff}
.cap-hero .under,.cap-hero .micro{color:#D9CDB5}
.cap-hero .rec{color:#E9DFC8;background:none;border-left-color:var(--g)}
.cap-hero .price{border-color:transparent}
.cap-hero .pic{background:var(--hb)}
body.cap-b .cap-hero .pic img{object-position:50% 14%}

@media(max-width:1023px){
/* hero */
.cap-hero{--iw:min(100vw,560px);display:block;min-height:0;padding:0 0 34px;overflow:hidden;position:relative}
.cap-hero .wrap.grid{display:block;padding:0 20px}
.cap-hero .pic{position:absolute;z-index:0;top:0;left:0;right:0;width:100%;max-width:none;height:calc(var(--iw)*var(--ph));margin:0;aspect-ratio:auto;border-radius:0;box-shadow:none;background:transparent;overflow:hidden;-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 12%,#000 56%,transparent 97%);mask-image:linear-gradient(180deg,transparent 0,#000 12%,#000 56%,transparent 97%)}
.cap-hero .pic img{position:absolute;left:50%;top:calc(var(--iw)*var(--ty));width:var(--iw);height:auto;max-width:none;transform:translateX(-50%);object-fit:cover}
.cap-hero .hero-txt{position:relative;z-index:2;display:flex;flex-direction:column;padding-top:calc(var(--iw)*var(--ts))}
.cap-hero .hero-txt>*{position:relative}
.cap-hero .kicker{position:absolute;top:16px;left:0;right:0;order:0;font-size:11px;line-height:1.4;letter-spacing:.07em;color:#E9D9AC;white-space:normal}
.cap-hero h1{order:1;color:#FBF6E9;font-size:clamp(30px,8.9vw,54px);text-wrap:balance;line-height:1.04;letter-spacing:-.02em;margin:0 0 12px}
.cap-hero .open{order:2;color:var(--g);font-size:clamp(18px,5.1vw,25px);line-height:1.3;margin:0 0 12px}
.cap-hero .sub{order:3;color:#F3EBD7;font-size:16.5px;line-height:1.5;margin:0 0 8px}
.cap-hero .date{order:4;color:#fff;font-size:15px;margin:0 0 16px}
.cap-hero .btn{order:5}
.cap-hero .under{order:6;color:#D9CDB5;margin-top:10px}
.cap-hero .rec{order:7;color:#E9DFC8;background:none;border:0;border-left:3px solid var(--g);border-radius:0;padding:2px 0 2px 14px;margin-top:22px}
.cap-hero .price{order:8;display:block;width:100%;background:var(--card);border:0;border-radius:18px;margin:22px 0 0;box-shadow:0 14px 30px -14px rgba(0,0,0,.6)}
.cap-hero .micro{order:9;color:#D9CDB5;margin-top:14px}
.cap-hero .wrap.grid{max-width:680px;margin:0 auto}
}
@media(min-width:561px) and (max-width:1023px){
.cap-hero .pic{-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 12%,#000 56%,transparent 97%),linear-gradient(90deg,transparent 0,#000 30%,#000 70%,transparent 100%);-webkit-mask-composite:source-in;mask-image:linear-gradient(180deg,transparent 0,#000 12%,#000 56%,transparent 97%),linear-gradient(90deg,transparent 0,#000 30%,#000 70%,transparent 100%);mask-composite:intersect}
}
@media(max-width:1023px){body.cap-b .cap-hero{background:linear-gradient(180deg,#414C29 0,#414C29 calc(var(--iw)*.95),#6E1F2F calc(var(--iw)*1.45))}}
.bar{display:none}
@media(max-width:767px){
body.cap section{padding:64px 0}
body.cap section.cap-hero{padding:0 0 34px}
body.cap h2{font-size:clamp(31px,9vw,42px);line-height:1.06;letter-spacing:-.02em;margin-bottom:26px}
body.cap p{font-size:17.5px}
body.cap .btn{display:block;width:100%;min-width:0;padding:19px 20px}
/* dores */
body.cap .pains{gap:16px;margin-bottom:30px}
body.cap .pains li{position:relative;background:var(--c-wine);color:#FBF6E9;border:0;border-radius:20px;padding:22px 22px 24px;font-size:21px;line-height:1.35;box-shadow:0 18px 30px -18px rgba(82,21,35,.75)}
body.cap .pains li:nth-child(even){background:var(--c-olive);box-shadow:0 18px 30px -18px rgba(62,74,39,.75)}
body.cap .pains li::before{content:"\\201C";display:block;font-style:normal;font-weight:600;font-size:58px;line-height:.7;height:26px;color:var(--g)}
body.cap .close-line{font-size:19px}
/* caixas e cartoes */
body.cap .split .box{border:0;box-shadow:0 14px 28px -18px rgba(0,0,0,.4)}
body.cap .split .box.good{border:0;box-shadow:inset 6px 0 0 var(--c-olive),0 14px 28px -18px rgba(0,0,0,.4)}
body.cap .calc{border:0;box-shadow:0 18px 34px -20px rgba(62,74,39,.55);max-width:none}
body.cap .offer{border:0;box-shadow:0 22px 40px -20px rgba(0,0,0,.6)}
body.cap .seal{border:0}
body.cap .faq summary{display:flex;justify-content:space-between;align-items:flex-start;gap:14px}
body.cap .faq summary::after{float:none;flex:none}
body.cap .faq details{border:0;background:#fff;box-shadow:0 10px 22px -16px rgba(62,74,39,.5)}
/* o que voce leva */
body.cap .cards.two{counter-reset:n;gap:18px}
body.cap .card{counter-increment:n;position:relative;border:0;border-radius:20px;padding:20px 20px 22px 92px;box-shadow:0 16px 30px -18px rgba(62,74,39,.55);background:#fff}
body.cap .card::before{content:counter(n,decimal-leading-zero);position:absolute;left:18px;top:14px;font-family:'Montserrat',sans-serif;font-weight:900;font-size:50px;line-height:1;letter-spacing:-.04em;color:var(--acc)}
body.cap .card:nth-child(2)::before{color:var(--c-olive)}
body.cap .card:nth-child(3)::before{color:var(--gold-d)}
body.cap .card:nth-child(4)::before{color:var(--acc)}
body.cap .card h3{font-size:20px}
/* programacao */
body.cap .sched{gap:0;margin-top:28px}
body.cap .sched li{position:relative;grid-template-columns:92px 1fr;column-gap:32px;background:none;border:0;border-radius:0;padding:0 0 26px;align-items:start}
body.cap .sched li::before{content:"";position:absolute;left:105px;top:8px;bottom:-8px;width:3px;background:var(--gold)}
body.cap .sched li:last-child::before{display:none}
body.cap .sched li::after{content:"";position:absolute;left:100px;top:8px;width:13px;height:13px;border-radius:3px;background:var(--acc)}
body.cap .sched .h{font-size:30px;line-height:1;letter-spacing:-.03em;color:var(--acc)}
body.cap .sched li>span:last-child{font-size:17.5px;line-height:1.45;padding-top:2px}
/* bio */
body.cap .bio .pic{max-width:none;border-radius:20px}
/* barra fixa */
body.cap .bar{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:55;align-items:center;gap:14px;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:#2a110b;box-shadow:0 -10px 26px rgba(0,0,0,.3);transform:translateY(110%);visibility:hidden;transition:transform .32s ease,visibility 0s .32s}
body.cap.show-bar .bar{transform:none;visibility:visible;transition-delay:0s}
body.cap .bar .p{line-height:1.05;color:#fff}
body.cap .bar .p small{display:block;font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--gold-l)}
body.cap .bar .p b{font-family:'Montserrat',sans-serif;font-weight:900;font-size:25px}
body.cap .bar .btn{flex:1;padding:15px 10px;font-size:15px;box-shadow:none}
body.cap.show-bar .wa{bottom:calc(88px + env(safe-area-inset-bottom))}
body.cap.show-bar .toast{bottom:calc(100px + env(safe-area-inset-bottom))}
body.cap footer{padding-bottom:110px}
/* animacoes leves */
@media(prefers-reduced-motion:no-preference){
.cap-hero .hero-txt>*{animation:up .7s cubic-bezier(.2,.7,.2,1) both}
.cap-hero h1{animation-delay:.05s}.cap-hero .open{animation-delay:.15s}.cap-hero .sub{animation-delay:.25s}.cap-hero .date{animation-delay:.3s}.cap-hero .btn{animation-delay:.38s}
.js body.cap .rv{opacity:0;transform:translateY(22px);transition:opacity .6s ease,transform .6s cubic-bezier(.2,.7,.2,1);transition-delay:calc(var(--i,0)*80ms)}
.js body.cap .rv.in{opacity:1;transform:none}
}
}
@keyframes up{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{transition:none!important;animation:none!important}}
`;

export function head({ title, description }) {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${title}</title>
<meta name="description" content="${description}">
<script>(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","znejevqrct");</script>
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${CONFIG.GTM_ID}');</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Montserrat:wght@800;900&display=swap" rel="stylesheet">
<style>${CSS}</style>
</head>
<body>
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${CONFIG.GTM_ID}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
`;
}

export function pic(name, alt, eager = false) {
  const base = '/cp-le02/img/' + name;
  return `<div class="pic"><img src="${base}-800.webp" srcset="${base}-480.webp 480w, ${base}-800.webp 800w" sizes="(min-width:800px) 480px, 360px" width="800" height="1200" alt="${alt}" decoding="async"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}></div>`;
}

export const FOOTER = `<footer><div class="wrap">Nathália Andrade · Psicóloga · CRP 2331-4 · © 2026</div></footer>`;

export const WA_ICON = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16.04 3C9.4 3 4 8.4 4 15.04c0 2.12.55 4.19 1.6 6.02L4 28l7.1-1.86a12 12 0 0 0 4.94 1.06h.01C22.68 27.2 28 21.8 28 15.16 28 8.5 22.68 3 16.04 3Zm0 21.9h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.78.99 1.01-3.68-.24-.38a9.86 9.86 0 0 1-1.52-5.2c0-5.45 4.44-9.88 9.9-9.88 5.46 0 9.9 4.43 9.9 9.88 0 5.46-4.44 9.86-9.86 9.86Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z"/></svg>`;

// Script de rastreio e interações das páginas de captura
export function captureScript() {
  return `<script>
(function(){
  var CHECKOUT_URL=${JSON.stringify(CONFIG.CHECKOUT_URL)};
  var PRODUTO=${JSON.stringify(CONFIG.PRODUTO)};
  var PRECO=${CONFIG.PRECO};
  window.dataLayer=window.dataLayer||[];
  function push(o){window.dataLayer.push(o);}
  function toast(msg){var t=document.getElementById('toast');if(!t)return;t.textContent=msg;t.classList.add('on');clearTimeout(toast._t);toast._t=setTimeout(function(){t.classList.remove('on');},3200);}
  // Repasse de UTMs e ids de clique até a Hotmart
  var KEYS=['utm_source','utm_medium','utm_campaign','utm_term','utm_content','fbclid','gclid','gbraid','wbraid','ttclid','src','sck'];
  function checkoutUrl(){
    var u=new URL(CHECKOUT_URL),cur=new URLSearchParams(location.search);
    KEYS.forEach(function(k){var v=cur.get(k);if(v)u.searchParams.set(k,v);});
    return u.toString();
  }
  document.querySelectorAll('[data-buy]').forEach(function(a){
    a.addEventListener('click',function(e){
      e.preventDefault();
      var id=a.getAttribute('data-buy');
      push({event:'cta_click',cta_id:id});
      if(!CHECKOUT_URL){toast('O link de compra será liberado em breve.');return;}
      push({event:'begin_checkout',cta_id:id,item_id:PRODUTO,value:PRECO,currency:'BRL'});
      var dest=checkoutUrl();
      setTimeout(function(){location.href=dest;},250);
    });
  });
  var wa=document.getElementById('wa');
  if(wa)wa.addEventListener('click',function(){push({event:'whatsapp_click',cta_id:'flutuante'});});
  // O botão do WhatsApp some enquanto um botão de compra está na tela, para nunca cobri-lo
  if('IntersectionObserver' in window&&wa){
    var vis=new Set();
    var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting)vis.add(en.target);else vis.delete(en.target);});wa.classList.toggle('hide',vis.size>0);},{threshold:0.01});
    document.querySelectorAll('[data-buy]:not([data-bar])').forEach(function(b){io.observe(b);});
  }

  // Barra fixa de compra (celular): aparece depois do botão do topo, some na oferta e no fechamento
  var bar=document.getElementById('bar'),hb=document.querySelector('[data-buy="hero"]');
  if(bar&&hb&&'IntersectionObserver' in window){
    var passed=false,ends=new Set();
    var upd=function(){var on=passed&&ends.size===0;document.body.classList.toggle('show-bar',on);bar.setAttribute('aria-hidden',on?'false':'true');var b=bar.querySelector('a');if(b)b.tabIndex=on?0:-1;};
    new IntersectionObserver(function(es){es.forEach(function(en){passed=!en.isIntersecting&&en.boundingClientRect.top<0;});upd();}).observe(hb);
    var eio=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting)ends.add(en.target);else ends.delete(en.target);});upd();},{threshold:0.15});
    document.querySelectorAll('#oferta,.final').forEach(function(x){eio.observe(x);});
  }
  // Entrada suave dos blocos na rolagem (só CSS + IntersectionObserver; desligada com prefers-reduced-motion)
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if('IntersectionObserver' in window&&!reduce){
    document.documentElement.classList.add('js');
    var rio=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');rio.unobserve(en.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:0.08});
    document.querySelectorAll('main section:not(.cap-hero) h2,.pains li,.sched li,.cards .card,.split .box,.faq details,.offer,.calc,.bio .pic,.videos figure,.prints img,.close-line').forEach(function(el){
      el.style.setProperty('--i',Array.prototype.indexOf.call(el.parentNode.children,el)%4);
      el.classList.add('rv');rio.observe(el);
    });
  }
  // Calculadora
  var m=document.getElementById('c-meta'),s=document.getElementById('c-sessao'),f=document.getElementById('c-freq'),o=document.getElementById('c-out');
  function calc(){
    var meta=parseFloat(m.value),ses=parseFloat(s.value),fr=parseFloat(f.value);
    if(!(meta>0)||!(ses>0)||!(fr>0)){o.innerHTML='Preencha a meta e o valor da sessão.';return;}
    var n=Math.ceil(meta/(ses*fr));
    o.innerHTML='Cerca de <b>'+n+'</b> '+(n===1?'paciente ou cliente':'pacientes ou clientes')+' em acompanhamento';
  }
  if(m){[m,s,f].forEach(function(el){el.addEventListener('input',calc);el.addEventListener('change',calc);});calc();}
})();
</script>`;
}

export const WA_BUTTON = `<a id="wa" class="wa" href="${CONFIG.WHATSAPP_DUVIDAS}" target="_blank" rel="noopener" aria-label="Falar no WhatsApp">${WA_ICON}</a><div id="toast" class="toast" role="status" aria-live="polite"></div>`;
