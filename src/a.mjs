// Proposta A «Prumo»: clara e calma. Fundo cinzento muito claro, cartões brancos de cantos generosos, o azul do
// logótipo no texto e o laranja só nos botões. Familjen Grotesk em tudo. Capa com o texto à esquerda e um mosaico
// (vídeo + duas fotografias) à direita; serviços e obras em filas que deslizam; antes e depois; quem somos.
import { livroReclamacoes } from '../legal-comum/index.mjs';
import {
  MARCA, SERVICOS, OBRAS, esc, url, icone, foto, video, logotipo, waUrl, WA_GERAL, waServico, instagramUrl, facebookUrl,
  ondeQuando, nomesServicos, servico, obra, ANO,
} from './util.mjs';
import {
  FACTOS, SOBRE, CONTACTOS, CANAIS, canalHtml, identificacaoLinha, formOrcamento, templatesObras, janelaObra,
  TERMOS, PRIVACIDADE, ERRO, OBRAS_DESTAQUE,
} from './conteudo.mjs';
import { ldInicio, ldMigalhas } from './layout.mjs';

const NAV = [['/servicos/', 'Serviços'], ['/obras/', 'Obras'], ['/sobre/', 'Sobre nós']];
const atual = (pg, c) => (pg.caminho === c ? ' aria-current="page"' : '');

function cabecalho(pg) {
  const links = NAV.map(([c, t]) => `<a href="${url(c)}"${atual(pg, c)}>${t}</a>`).join('');
  return `<header class="topo" data-cabecalho>
  <div class="topo__barra">
    <a class="topo__marca" href="${url('/')}" aria-label="Upangue Unene, página inicial">${logotipo({ classe: 'topo__logo', largura: 128 })}</a>
    <nav class="topo__nav" aria-label="Principal">${links}</nav>
    <a class="botao botao--laranja topo__cta" href="${url('/contactos/')}"${atual(pg, '/contactos/')}>Pedir orçamento</a>
    <button class="topo__menu" type="button" data-menu-botao aria-expanded="false" aria-controls="menu">${icone('menu')}<span class="sr">Abrir o menu</span></button>
  </div>
  <div class="menu" id="menu" data-menu hidden>
    <nav class="menu__nav" aria-label="Menu">
      ${NAV.map(([c, t]) => `<a href="${url(c)}"${atual(pg, c)}>${t}${icone('seta')}</a>`).join('')}
      <a href="${url('/contactos/')}"${atual(pg, '/contactos/')}>Contactos${icone('seta')}</a>
    </nav>
    <div class="menu__acoes">
      <a class="botao botao--laranja" href="${url('/contactos/')}">Pedir orçamento</a>
      <a class="botao botao--linha" href="${waUrl(WA_GERAL)}" rel="noopener" target="_blank">${icone('whatsapp')}WhatsApp</a>
    </div>
  </div>
</header>`;
}

function rodape() {
  const servs = ['pladur', 'tetos-com-luz', 'barramento-e-pintura', 'casas-de-banho', 'telhados'].map((id) => servico(id));
  return `<footer class="rodape">
  <div class="rodape__grelha">
    <div class="rodape__marca">
      <a href="${url('/')}" aria-label="Upangue Unene, página inicial">${logotipo({ versao: 'inteiro', classe: 'rodape__logo', largura: 220 })}</a>
      <p>${esc(MARCA.frase)}</p>
      <div class="rodape__redes">
        <a href="${instagramUrl()}" rel="noopener" target="_blank" aria-label="Instagram">${icone('instagram')}</a>
        <a href="${facebookUrl()}" rel="noopener" target="_blank" aria-label="Facebook">${icone('facebook')}</a>
      </div>
    </div>
    <nav class="rodape__col" aria-labelledby="rod-servicos">
      <h2 id="rod-servicos">Serviços</h2>
      <ul>${servs.map((s) => `<li><a href="${url('/servicos/')}#${s.id}">${esc(s.curto)}</a></li>`).join('')}</ul>
    </nav>
    <nav class="rodape__col" aria-labelledby="rod-empresa">
      <h2 id="rod-empresa">Empresa</h2>
      <ul><li><a href="${url('/obras/')}">Obras</a></li><li><a href="${url('/sobre/')}">Sobre nós</a></li><li><a href="${url('/contactos/')}">Contactos</a></li></ul>
    </nav>
    <div class="rodape__col">
      <h2>Pedidos</h2>
      <ul class="rodape__pedidos">
        <li><a href="${url('/contactos/')}">${icone('orcamento')}Pedir orçamento</a></li>
        <li><a href="${waUrl(WA_GERAL)}" rel="noopener" target="_blank">${icone('whatsapp')}WhatsApp</a></li>
        <li>${icone('pin')}${esc(MARCA.zona)}</li>
      </ul>
    </div>
  </div>
  <div class="rodape__fim" data-rodape-fim>
    <p>© ${ANO} ${esc(MARCA.nome)}</p>
    <nav aria-label="Informação legal"><a href="${url('/termos/')}">Termos e condições</a><a href="${url('/privacidade/')}">Política de privacidade</a>${livroReclamacoes()}</nav>
  </div>
</footer>`;
}

// ——— peças ———
// Na página inicial cada fotografia aparece uma vez: as da capa não voltam nos serviços nem nas obras.
const CAPA = ['sala-corroios', 'igreja', 'casa-banho'];
const FOTO_SERVICO_INICIO = {
  'casas-de-banho': ['casa-banho-duche', 'O duche de uma casa de banho renovada, com azulejo cinzento e espelho com luz'],
  pavimentos: ['casa-interior', 'Quarto com piso flutuante novo, numa casa recuperada'],
};
const OBRAS_INICIO = ['painel-tv-lisboa', 'obra-107', 'parede-tv-amora', 'humidade-e-pladur', 'molduras-lisboa', 'teto-corroios'];
const cartaoServico = (s, { inicio = false } = {}) => {
  const [f, alt] = (inicio && FOTO_SERVICO_INICIO[s.id]) || [s.foto, s.alt];
  return `<li><a class="servico-cartao" href="${url('/servicos/')}#${s.id}">
  <span class="servico-cartao__foto">${foto(f, { alt, sizes: '(min-width: 1000px) 270px, (min-width: 600px) 36vw, 64vw' })}</span>
  <span class="servico-cartao__nome">${esc(s.nome)}</span>
</a></li>`;
};

const capaObra = (o) => o.fotos[0];
const cartaoObra = (o, { botao = false } = {}) => {
  const dentro = `<span class="obra-cartao__foto">${foto(capaObra(o), { alt: '', sizes: '(min-width: 1000px) 380px, (min-width: 600px) 46vw, 80vw' })}${o.video ? `<span class="obra-cartao__video">${icone('play')}Vídeo</span>` : ''}</span>
  <span class="obra-cartao__texto"><strong>${esc(o.titulo)}</strong><span>${o.numero ? `Obra ${esc(o.numero)} · ` : ''}${esc(ondeQuando(o))}</span></span>`;
  return botao
    ? `<button class="obra-cartao" type="button" data-abrir-obra="${o.id}" aria-haspopup="dialog">${dentro}</button>`
    : `<a class="obra-cartao" href="${url('/obras/')}#obra=${o.id}">${dentro}</a>`;
};

const setas = (rotulo) => `<div class="fila__setas"><button type="button" class="fila__seta" data-fila-ant aria-label="${rotulo} anteriores">${icone('setaEsq')}</button><button type="button" class="fila__seta" data-fila-seg aria-label="${rotulo} seguintes">${icone('seta')}</button></div>`;

// ——— páginas ———
function inicio() {
  const destaque = OBRAS_INICIO.map(obra);
  const casa = obra('casa-recuperada');
  return `
<section class="capa">
  <div class="capa__texto">
    <p class="capa__local">${icone('pin')}${esc(MARCA.zona)}</p>
    <h1>Remodelações e acabamentos que fazem a diferença.</h1>
    <p class="capa__frase">Pladur, tetos com luz, barramento e pintura, casas de banho e humidade — do início ao último acabamento.</p>
    <div class="capa__botoes">
      <a class="botao botao--laranja botao--grande" href="${url('/contactos/')}">Pedir orçamento</a>
      <a class="botao botao--linha botao--grande" href="${url('/obras/')}">Ver obras</a>
    </div>
    <ul class="capa__factos">${FACTOS.map((f) => `<li>${icone(f.icone)}${esc(f.t)}</li>`).join('')}</ul>
  </div>
  <div class="capa__mosaico">
    <figure class="capa__peca capa__peca--alta">${video('sala-corroios', { prioridade: true, rotulo: 'Sala em Corroios: perfis de luz no teto e painel de efeito mármore' })}<figcaption>Sala, Corroios</figcaption></figure>
    <figure class="capa__peca">${foto('igreja', { alt: 'Igreja em Angola com teto curvo, focos e o painel da cruz iluminado', sizes: '(min-width: 1000px) 260px, 44vw', prioridade: true })}<figcaption>Igreja, Angola</figcaption></figure>
    <figure class="capa__peca">${foto('casa-banho', { alt: 'Casa de banho renovada com espelho com luz', sizes: '(min-width: 1000px) 260px, 44vw', prioridade: true })}<figcaption>Casa de banho</figcaption></figure>
  </div>
</section>

<section class="secao" aria-labelledby="t-servicos">
  <div class="secao__cab"><h2 id="t-servicos">O que fazemos</h2><a class="ligacao" href="${url('/servicos/')}">Todos os serviços${icone('seta')}</a></div>
  <div class="fila" data-fila>
    <ul class="fila__lista" data-fila-lista>${SERVICOS.map((x) => cartaoServico(x, { inicio: true })).join('')}</ul>
    ${setas('Serviços')}
  </div>
</section>

<section class="secao" aria-labelledby="t-obras">
  <div class="secao__cab"><h2 id="t-obras">Mais obras</h2><a class="ligacao" href="${url('/obras/')}">Todas as obras${icone('seta')}</a></div>
  <div class="fila fila--obras" data-fila>
    <ul class="fila__lista" data-fila-lista>${destaque.map((o) => `<li>${cartaoObra(o)}</li>`).join('')}</ul>
    ${setas('Obras')}
  </div>
</section>

<section class="secao antes-depois" aria-labelledby="t-antes">
  <div class="antes-depois__texto">
    <h2 id="t-antes">Antes e depois</h2>
    <p>${esc(casa.texto)}</p>
    <a class="ligacao" href="${url('/obras/')}#obra=${casa.id}">Ver a obra${icone('seta')}</a>
  </div>
  <div class="antes-depois__fotos">
    <figure>${foto('casa-antes', { alt: 'A casa antes da obra: fachada degradada e telhado velho', sizes: '(min-width: 1000px) 300px, 45vw' })}<figcaption>Antes</figcaption></figure>
    <figure>${foto('casa-depois', { alt: 'A mesma casa depois da obra: fachada pintada de branco', sizes: '(min-width: 1000px) 300px, 45vw' })}<figcaption>Depois</figcaption></figure>
  </div>
</section>

<section class="secao quem" aria-labelledby="t-quem">
  <div class="quem__cartao">
    <div class="quem__foto">${foto('dono', { alt: 'O fundador da Upangue Unene num armazém de materiais', sizes: '(min-width: 700px) 220px, 60vw' })}</div>
    <div class="quem__texto">
      <h2 id="t-quem">Quem somos</h2>
      <p>${esc(SOBRE.texto[0])}</p>
      <a class="ligacao" href="${url('/sobre/')}">Conhecer a empresa${icone('seta')}</a>
    </div>
  </div>
</section>`;
}

function paginaServicos() {
  return `
<header class="cabeca">
  <h1>Serviços</h1>
  <p>Do pladur à pintura, fazemos a obra toda. Escolha um serviço para pedir o orçamento.</p>
</header>
<ul class="servicos">${SERVICOS.map((s) => `<li id="${s.id}">
  <a class="servico" href="${url('/contactos/')}#servico=${s.id}">
    <span class="servico__foto">${foto(s.foto, { alt: s.alt, sizes: '(min-width: 1000px) 380px, (min-width: 600px) 46vw, 92vw' })}</span>
    <span class="servico__texto">
      <strong class="servico__nome">${esc(s.nome)}</strong>
      <span class="servico__frase">${esc(s.frase)}</span>
      <span class="servico__itens">${s.itens.map((i) => `<span>${icone('check')}${esc(i)}</span>`).join('')}</span>
      <span class="servico__acao">Pedir orçamento${icone('seta')}</span>
    </span>
  </a>
</li>`).join('')}</ul>`;
}

function paginaObras() {
  const usados = [...new Set(OBRAS.flatMap((o) => o.servicos))];
  const filtros = SERVICOS.filter((s) => usados.includes(s.id));
  return `
<header class="cabeca">
  <h1>Obras</h1>
  <p>Algumas das obras que fizemos em Lisboa, na Margem Sul e em Angola.</p>
</header>
<div class="filtros" role="group" aria-label="Filtrar as obras">
  <button type="button" class="filtro" data-filtro="" aria-pressed="true">Todas</button>
  ${filtros.map((s) => `<button type="button" class="filtro" data-filtro="${s.id}" aria-pressed="false">${esc(s.curto)}</button>`).join('')}
  <button type="button" class="filtro" data-filtro="angola" aria-pressed="false">Angola</button>
</div>
<ul class="obras" data-obras>${OBRAS.map((o) => `<li data-tags="${o.servicos.join(' ')}${o.local === 'Angola' ? ' angola' : ''}">${cartaoObra(o, { botao: true })}</li>`).join('')}</ul>
<p class="obras__vazio" data-obras-vazio hidden>Ainda não há obras deste tipo aqui.</p>
${templatesObras()}
${janelaObra()}`;
}

function paginaSobre() {
  return `
<section class="sobre">
  <div class="sobre__foto">${foto('dono', { alt: 'O fundador da Upangue Unene num armazém de materiais, de colete', sizes: '(min-width: 900px) 420px, 92vw', prioridade: true })}</div>
  <div class="sobre__texto">
    <h1>${esc(SOBRE.titulo)}</h1>
    <p class="sobre__frase">${esc(SOBRE.frase)}</p>
    ${SOBRE.texto.map((p) => `<p>${esc(p)}</p>`).join('')}
    <blockquote class="sobre__citacao"><p>«${esc(SOBRE.citacao)}»</p></blockquote>
  </div>
</section>
<ul class="factos">${SOBRE.factos.map((f) => `<li><strong>${esc(f.t)}</strong><span>${esc(f.d)}</span></li>`).join('')}</ul>
<section class="onde" aria-labelledby="t-onde">
  <h2 id="t-onde">Onde trabalhamos</h2>
  <p>${esc(SOBRE.onde)}</p>
  <ul class="onde__locais">${MARCA.localidades.map((l) => `<li>${icone('pin')}${esc(l)}</li>`).join('')}</ul>
  <a class="botao botao--laranja" href="${url('/contactos/')}">Pedir orçamento</a>
</section>`;
}

function paginaContactos() {
  return `
<header class="cabeca">
  <h1>${esc(CONTACTOS.titulo)}</h1>
  <p>${esc(CONTACTOS.frase)}</p>
</header>
<div class="contactos">
  <div class="contactos__form">${formOrcamento()}</div>
  <aside class="contactos__lado" aria-label="Outras formas de contacto">
    <h2>Fale connosco</h2>
    <div class="canais">${CANAIS().map((c) => canalHtml(c, 'canal')).join('')}</div>
    <h2>Como funciona</h2>
    <ul class="como">${CONTACTOS.comoFunciona.map((l) => `<li>${icone(l.icone)}<span><strong>${esc(l.t)}</strong> ${esc(l.d)}</span></li>`).join('')}</ul>
    ${identificacaoLinha()}
  </aside>
</div>`;
}

const legal = (d) => `<article class="texto-legal"><h1>${esc(d.titulo)}</h1><p class="texto-legal__frase">${esc(d.frase)}</p>${d.html()}</article>`;

function erro() {
  return `<section class="erro"><h1>${esc(ERRO.titulo)}</h1><p>${esc(ERRO.frase)}</p>
  <div class="capa__botoes"><a class="botao botao--laranja" href="${url('/')}">Ir para o início</a><a class="botao botao--linha" href="${url('/obras/')}">Ver obras</a></div></section>`;
}

export const variante = {
  nome: 'Prumo',
  tema: '#FFFFFF',
  fontes: ['familjen-grotesk.woff2'],
  cabecalho,
  rodape,
  paginas: () => [
    { caminho: '/', id: 'inicio', inicio: true, corpo: inicio(), ld: ldInicio() },
    { caminho: '/servicos/', id: 'servicos', titulo: 'Serviços', descricao: 'Pladur, tetos com luz, barramento e pintura, humidade, piso flutuante, molduras, casas de banho e telhados, em Lisboa e na Margem Sul.', corpo: paginaServicos(), ld: ldMigalhas('Serviços', '/servicos/') },
    { caminho: '/obras/', id: 'obras', titulo: 'Obras', descricao: 'Obras da Upangue Unene em Lisboa, na Margem Sul e em Angola: tetos com luz, pladur, casas de banho, pintura e remodelações completas.', corpo: paginaObras(), ld: ldMigalhas('Obras', '/obras/') },
    { caminho: '/sobre/', id: 'sobre', titulo: 'Sobre nós', descricao: SOBRE.frase, corpo: paginaSobre(), ld: ldMigalhas('Sobre nós', '/sobre/') },
    { caminho: '/contactos/', id: 'contactos', titulo: 'Contactos e orçamentos', descricao: 'Peça o seu orçamento sem compromisso pelo WhatsApp ou pelo telefone. Lisboa e Margem Sul.', corpo: paginaContactos(), ld: ldMigalhas('Contactos', '/contactos/') },
    { caminho: '/termos/', id: 'legal', titulo: TERMOS.titulo, descricao: TERMOS.frase, corpo: legal(TERMOS), indexar: false },
    { caminho: '/privacidade/', id: 'legal', titulo: PRIVACIDADE.titulo, descricao: PRIVACIDADE.frase, corpo: legal(PRIVACIDADE), indexar: false },
    { caminho: '/404.html', id: 'erro', titulo: 'Página não encontrada', corpo: erro(), indexar: false },
  ],
};

export { nomesServicos, waServico };
