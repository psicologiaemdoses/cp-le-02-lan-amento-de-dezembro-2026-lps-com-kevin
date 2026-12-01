import { CONFIG } from './config.mjs';
import { head, FOOTER, WA_BUTTON, captureScript, pic } from './shared.mjs';

const TITLE = 'Imersão Atraia Pacientes com IA | 13/12, ao vivo';
const DESC =
  'Aprenda a atrair pacientes e clientes que pagam o valor da sua sessão, usando a IA a seu favor. Domingo, 13/12, das 14h às 17h, ao vivo.';
const LOTE = CONFIG.LOTE;
const lotePart = LOTE.toLowerCase();
const CTA = 'Quero garantir o meu ingresso';

const buy = (id) => `<a class="btn" href="#oferta" data-buy="${id}">${CTA}</a>`;
const garantiaLinha = `<p class="under">Garantia de 7 dias · Pagamento seguro pela Hotmart</p>`;
const priceCard = `<div class="price"><div class="l">Ingresso</div><div class="v">R$19,97<span class="t">${LOTE}</span></div><div class="s">Se houver outro lote, o preço aumenta.</div></div>`;

const VARIANTS = {
  a: {
    heroPic: 'nathalia-sorriso',
    abertura: 'A IA está aí. Quem aprende a usar a seu favor sai na frente.',
    dores: [
      'Eu crio conteúdo todo dia e parece que estou falando sozinha.',
      'Eu posto, e quem eu preciso não chega.',
      'Eu não sei o que postar, não sei como falar, e tenho vergonha de aparecer.',
      'Quando uso IA, o texto sai com a cara de todo mundo.',
      'Eu quero atender pacientes ou clientes que possam pagar o valor cheio da minha sessão.',
      'Eu não quero ficar escrava de atendimento social, nem presa ao valor que a plataforma define.',
    ],
    problemaTitulo: 'A IA está aí. Quem aprende a usar a seu favor sai na frente.',
    problema: `
      <p>A IA cria conteúdo em minutos. Mas conteúdo com cara de IA afasta o paciente e enfraquece o seu posicionamento. A diferença está em como você usa.</p>
      <p>O mesmo pedido, dois resultados. Sem contexto, o texto serve para qualquer psicóloga. Com contexto, só você escreveria.</p>
      <div class="split">
        <div class="box"><div class="tag">Pedido genérico</div><div class="req">faz um post sobre ansiedade.</div><p class="res"><strong>Resultado:</strong> um texto que serve para qualquer pessoa.</p></div>
        <div class="box good"><div class="tag">Pedido com contexto</div><div class="req">o seu público, o seu jeito de falar e o seu limite como profissional.</div><p class="res"><strong>Resultado:</strong> um texto que só você escreveria.</p></div>
      </div>
      <p>Na imersão, eu mostro a diferença ao vivo.</p>
      <p><strong>Foque em atender. A IA ajuda você a ser encontrada.</strong> Ser boa no atendimento é o começo. Ser encontrada por quem pode pagar é o próximo passo.</p>`,
    faq: [
      ['Preciso já atender para participar?', 'Não precisa. O conteúdo foi pensado para quem já atende e quer cobrar melhor, e quem está começando aproveita o caminho. Se você ainda está na graduação, a imersão fala de preparo e de como a profissão se mostra, e não de oferecer atendimento antes da hora.'],
      ['É para psicólogas e para terapeutas?', 'Sim. A conversa serve às duas, sempre respeitando as regras da sua própria categoria profissional.'],
      ['A IA não deixa o meu conteúdo genérico?', 'Deixa, quando ela não conhece você. Na imersão, eu mostro a diferença ao vivo e como a IA passa a conhecer o seu público e o seu jeito de falar, dentro da ética da sua profissão.'],
      ['Vai ter gravação?', 'O ingresso dá acesso à aula ao vivo. Se você não pode estar ao vivo, adicione o Kit conteúdo sem cara de IA na hora da compra: ele inclui o acesso vitalício à gravação da imersão.'],
      ['Preciso pagar por alguma ferramenta de IA?', 'Não. Você usa a IA que já usa.'],
      ['Tem promessa de resultado?', 'Não. A imersão entrega método e a sua primeira semana de conteúdo. O resultado depende do que você fizer com ele.'],
      ['Como eu entro na aula?', 'Depois da compra, você recebe o link de acesso por e-mail.'],
      ['E se eu não gostar?', 'Você tem 7 dias de garantia, pela Hotmart.'],
    ],
    fechamento: 'Uma tarde para aprender a atrair pacientes e clientes que pagam o valor da sua sessão, usando a IA a seu favor.',
  },
  b: {
    heroPic: 'nathalia-b-hero',
    abertura: 'Foque em atender. A IA ajuda você a ser encontrada.',
    dores: [
      'Eu trabalho muito e não tenho tempo para criar conteúdo.',
      'Sou boa no que faço, mas quem eu preciso não chega.',
      'Quando uso IA, o texto sai com a cara de todo mundo.',
      'Tenho receio de usar IA e ferir a ética da minha profissão.',
      'Eu não sei o que postar, não sei como falar, e tenho vergonha de aparecer.',
      'Eu quero atender pacientes ou clientes que possam pagar o valor cheio da minha sessão.',
    ],
    problemaTitulo: 'Ser boa no atendimento é o começo. Ser encontrada por quem pode pagar é o próximo passo.',
    problema: `
      <p>Você pode ser muito boa no que faz e ainda assim não ser encontrada. A IA ajuda você a ser encontrada, e deixa você livre para focar em atender os seus pacientes e clientes.</p>
      <p>A IA cria conteúdo em minutos. Quem aprende a usar a seu favor sai na frente. O mesmo pedido, dois resultados: sem contexto, o texto serve para qualquer psicóloga. Com contexto, só você escreveria.</p>
      <p>A ética vem junto: sem promessa de resultado e sem expor paciente ou cliente.</p>`,
    faq: [
      ['A IA não deixa o meu conteúdo genérico?', 'Deixa, quando ela não conhece você. Na imersão, eu mostro a diferença ao vivo e como a IA passa a conhecer o seu público e o seu jeito de falar, dentro da ética da sua profissão.'],
      ['Preciso já atender para participar?', 'Não precisa. O conteúdo foi pensado para quem já atende e quer cobrar melhor, e quem está começando aproveita o caminho. Se você ainda está na graduação, a imersão fala de preparo e de como a profissão se mostra, e não de oferecer atendimento antes da hora.'],
      ['É para psicólogas e para terapeutas?', 'Sim. A conversa serve às duas, sempre respeitando as regras da sua própria categoria profissional.'],
      ['Vai ter gravação?', 'O ingresso dá acesso à aula ao vivo. Se você não pode estar ao vivo, adicione o Kit conteúdo sem cara de IA na hora da compra: ele inclui o acesso vitalício à gravação da imersão.'],
      ['Preciso pagar por alguma ferramenta de IA?', 'Não. Você usa a IA que já usa.'],
      ['Tem promessa de resultado?', 'Não. A imersão entrega método e a sua primeira semana de conteúdo. O resultado depende do que você fizer com ele.'],
      ['Como eu entro na aula?', 'Depois da compra, você recebe o link de acesso por e-mail.'],
      ['E se eu não gostar?', 'Você tem 7 dias de garantia, pela Hotmart.'],
    ],
    fechamento: 'Foque em atender. Uma tarde para a IA ajudar você a ser encontrada por pacientes e clientes que pagam o valor da sua sessão.',
  },
};

export function buildCapture(v) {
  const d = VARIANTS[v];
  return `${head({ title: TITLE, description: DESC }).replace('<body>', `<body class="cap${v === 'b' ? ' cap-b' : ''}">`)}
<main>
<section class="hero cap-hero"><div class="wrap grid">
  <div class="hero-txt">
    <div class="kicker">Imersão Atraia Pacientes com IA · domingo, 13/12 · das 14h às 17h · ao vivo</div>
    <p class="open">${d.abertura}</p>
    <h1>Imersão Atraia Pacientes com IA</h1>
    <p class="sub">Aprenda a atrair pacientes e clientes que pagam o valor da sua sessão, usando a IA a seu favor.</p>
    <p class="date">Domingo, 13/12, das 14h às 17h, ao vivo.</p>
    ${buy('hero')}
    ${garantiaLinha}
    <p class="rec">Ao vivo, domingo, 13/12. Não pode nesse horário? Adicione o Kit conteúdo sem cara de IA, com acesso vitalício à gravação, na hora da compra.</p>
    ${priceCard}
    <p class="micro">Ao vivo com a Nathália Andrade, psicóloga.</p>
  </div>
  ${pic(d.heroPic,'Nathália Andrade, psicóloga', true)}
</div></section>

<section class="alt t-light"><div class="wrap narrow">
  <h2>Você já pensou alguma dessas frases?</h2>
  <ul class="pains">${d.dores.map((t) => `<li>${t}</li>`).join('')}</ul>
  <p class="close-line">Se você se viu em alguma delas, essa tarde foi pensada para você.</p>
  ${buy('dores')}
</div></section>

<section class="t-olive"><div class="wrap">
  <h2 style="text-align:center">O que as alunas dizem depois de aplicar o que aprenderam.</h2>
  <div class="videos">
    <figure style="margin:0"><div class="ph video">Espaço reservado: vídeo de aluna 1 (vertical, sem som automático)</div><figcaption>Legenda do vídeo 1</figcaption></figure>
    <figure style="margin:0"><div class="ph video">Espaço reservado: vídeo de aluna 2 (vertical, sem som automático)</div><figcaption>Legenda do vídeo 2</figcaption></figure>
    <figure style="margin:0"><div class="ph video">Espaço reservado: vídeo de aluna 3 (vertical, sem som automático)</div><figcaption>Legenda do vídeo 3</figcaption></figure>
  </div>
  <div class="prints">
    <div class="ph print">Espaço reservado: print de feedback 1</div><div class="ph print">Espaço reservado: print de feedback 2</div>
    <div class="ph print">Espaço reservado: print de feedback 3</div><div class="ph print">Espaço reservado: print de feedback 4</div>
  </div>
  <p class="aviso">Resultados variam de pessoa para pessoa e não são garantidos.</p>
</div></section>

<section class="alt t-light"><div class="wrap narrow">
  <h2>${d.problemaTitulo}</h2>
  ${d.problema}
</div></section>

<section class="t-wine"><div class="wrap narrow">
  <h2>Dezembro é o mês de decidir janeiro</h2>
  <p>Seu janeiro pode começar organizado. Comece 2027 já captando pacientes e clientes. Dezembro ainda dá tempo de decidir como o ano começa, e quem aprende antes do fim do ano chega em janeiro sabendo o que postar.</p>
</div></section>

<section class="alt t-light"><div class="wrap">
  <h2>O que você leva em uma tarde</h2>
  <div class="cards two">
    <div class="card"><h3>A IA ao vivo</h3><p>Veja o mesmo pedido, sem contexto e com contexto, e entenda por que um texto serve para qualquer psicóloga e o outro só você escreveria.</p></div>
    <div class="card"><h3>O contexto que muda tudo</h3><p>Aprenda o que a IA precisa saber sobre o seu público e o seu jeito de falar, dentro da ética da sua profissão.</p></div>
    <div class="card"><h3>A sua primeira semana de conteúdo</h3><p>Saia com ela pronta, feita ao vivo, para você focar em atender.</p></div>
    <div class="card"><h3>Atrair quem pode pagar</h3><p>Entenda como o seu conteúdo passa a falar com pacientes e clientes que pagam o valor da sua sessão.</p></div>
  </div>
</div></section>

<section class="t-olive"><div class="wrap narrow">
  <h2>Não pode ao vivo?</h2>
  <p>Se o horário não funciona para você, adicione o Kit conteúdo sem cara de IA na hora da compra: o seu perfil pronto para a IA escrever como você, pedidos prontos para criar conteúdo em minutos e o acesso vitalício à gravação da imersão, por R$97,97 (de R$247,97). O ingresso sozinho dá acesso à aula ao vivo, sem a gravação.</p>
</div></section>

<section class="alt t-light"><div class="wrap narrow">
  <h2>Quantos pacientes ou clientes você precisa?</h2>
  <div class="calc">
    <div><label for="c-meta">Quanto quer fechar por mês (R$)</label><input id="c-meta" type="number" inputmode="decimal" min="0" value="6000"></div>
    <div><label for="c-sessao">Valor da sua sessão (R$)</label><input id="c-sessao" type="number" inputmode="decimal" min="0" value="150"></div>
    <div><label for="c-freq">Sessões por paciente no mês</label><select id="c-freq"><option value="4">Semanal (4 sessões)</option><option value="2">Quinzenal (2 sessões)</option><option value="1">Mensal (1 sessão)</option></select></div>
    <div class="out" id="c-out" aria-live="polite"></div>
    <p class="note">Exemplo ilustrativo. Cada pessoa tem a sua meta e o seu valor de sessão.</p>
  </div>
  <div style="margin-top:24px">${buy('calculadora')}</div>
</div></section>

<section class="t-wine"><div class="wrap narrow">
  <h2>Eu não vou te ensinar a ter agenda cheia. Eu não desejo isso para você.</h2>
  <p>Desejo que você atenda quem você quer atender, no seu ritmo, pelo valor que sustenta o seu trabalho. Isso começa em ser encontrada por quem pode pagar o valor da sua sessão, com um conteúdo que tem a sua cara.</p>
  <p>É possível cobrar R$300 por sessão. É possível chegar a 5, 10, 15 mil por mês com atendimentos particulares. Essas são possibilidades que existem na nossa profissão, e a imersão não promete esse número para ninguém. O que ela entrega é um caminho e um plano.</p>
</div></section>

<section class="alt t-light"><div class="wrap narrow">
  <h2>Para quem é</h2>
  <p>É para você que atende e quer cobrar melhor, e também para quem está começando e quer entender o caminho antes de seguir sozinha. Vale para psicólogas e terapeutas, de qualquer abordagem, que já postam ou ainda não.</p>
  <p>Não é para quem busca fórmula mágica nem promessa de número, e nem para quem não pretende aplicar o que aprender.</p>
</div></section>

<section class="t-olive"><div class="wrap">
  <div class="bio">
    ${pic('nathalia-bio','Nathália Andrade, psicóloga')}
    <div>
      <div class="kicker">Quem conduz</div>
      <h2 style="margin-top:8px">Nathália Andrade</h2>
      <p><strong>Psicóloga</strong></p>
      <ul>
        <li>Especialização em TCC</li>
        <li>MBA em andamento na USP</li>
        <li>Mais de seis anos no digital</li>
        <li>Mais de 1.500 alunas</li>
      </ul>
      <p>Trabalhei em uma loja de semijoias durante a graduação, me formei na pandemia e comecei a aparecer no Instagram antes de me sentir pronta. Quando os atendimentos particulares passaram a pagar mais do que o meu salário, deixei o emprego.</p>
    </div>
  </div>
</div></section>

<section class="alt t-light"><div class="wrap narrow">
  <h2>Programação</h2>
  <p><strong>Domingo, 13/12, das 14h às 17h, ao vivo.</strong></p>
  <ul class="sched">
    <li><span class="h">14h00</span><span>A IA está aí. O mesmo pedido, sem contexto e com contexto.</span></li>
    <li><span class="h">14h20</span><span>O contexto que faz a IA falar do seu jeito, para o seu público.</span></li>
    <li><span class="h">14h50</span><span>A sua primeira semana de conteúdo, feita ao vivo.</span></li>
    <li><span class="h">15h20</span><span>Como seguir depois da aula e o próximo passo para quem quiser continuar.</span></li>
    <li><span class="h">16h10</span><span>Perguntas.</span></li>
    <li><span class="h">16h45</span><span>Sorteio de uma análise de perfil.</span></li>
    <li><span class="h">17h00</span><span>Encerramento.</span></li>
  </ul>
</div></section>

<section id="oferta" class="t-wine"><div class="wrap narrow">
  <div class="offer">
    <h2 style="margin-bottom:6px">Ingresso: R$19,97 no ${lotePart}.</h2>
    <p>Se houver outro lote, o preço aumenta.</p>
    <h3>O que o ingresso inclui</h3>
    <p>A imersão ao vivo, os exercícios durante a aula, a sua primeira semana de conteúdo feita ao longo da tarde e o link de acesso enviado por e-mail depois da compra.</p>
    <h3>Não pode assistir ao vivo?</h3>
    <p>Adicione o Kit conteúdo sem cara de IA na hora da compra: o seu perfil pronto para a IA escrever como você, pedidos prontos para criar conteúdo em minutos e o acesso vitalício à gravação da imersão, por R$97,97 (de R$247,97). O ingresso sozinho dá acesso à aula ao vivo, sem a gravação.</p>
    <div class="seals"><span class="seal">Garantia: 7 dias, pela Hotmart</span><span class="seal">Pagamento seguro pela Hotmart</span></div>
    <div style="margin-top:18px">${buy('oferta')}</div>
  </div>
</div></section>

<section class="alt t-light"><div class="wrap narrow faq">
  <h2>Perguntas frequentes</h2>
  ${d.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n  ')}
</div></section>

<section class="final t-olive"><div class="wrap narrow">
  <h2>Domingo, 13/12, <span class="hl">das 14h às 17h.</span></h2>
  <p>${d.fechamento}</p>
  ${buy('fechamento')}
  <p class="under">Garantia de 7 dias · Pagamento seguro pela Hotmart</p>
  <div class="price"><div class="l">Ingresso</div><div class="v">R$19,97<span class="t">${LOTE}</span></div><div class="s">Se houver outro lote, o preço aumenta.</div></div>
</div></section>
</main>
<div class="bar" id="bar" aria-hidden="true"><div class="p"><small>Ingresso</small><b>R$19,97</b></div><a class="btn" href="#oferta" data-buy="barra" data-bar tabindex="-1">${CTA}</a></div>
${FOOTER}
${WA_BUTTON}
${captureScript()}
</body>
</html>
`;
}
