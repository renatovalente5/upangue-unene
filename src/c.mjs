// Proposta C «Planta»: técnica, como uma folha de obra. Papel azulado com quadrícula, o azul do logótipo nos títulos,
// cotas laranja por cima das fotografias e etiquetas em letra de máquina (IBM Plex Sans + Plex Mono). Capa ao centro
// com três «figuras»; o registo das obras numa tabela; serviços em grelha; a ficha da empresa. O rodapé é uma
// legenda de desenho (a caixa com as células).
import { livroReclamacoes } from '../legal-comum/index.mjs';
import {
  MARCA, SERVICOS, OBRAS, esc, url, icone, foto, video, logotipo, waUrl, WA_GERAL, instagramUrl, facebookUrl,
  ondeQuando, nomesServicos, servico, obra, quando, ANO,
} from './util.mjs';
import {
  SOBRE, CONTACTOS, CANAIS, canalHtml, identificacaoLinha, formOrcamento, templatesObras, janelaObra,
  TERMOS, PRIVACIDADE, ERRO,
} from './conteudo.mjs';
import { ldInicio, ldMigalhas } from './layout.mjs';

const NAV = [['/servicos/', 'Serviços'], ['/obras/', 'Obras'], ['/sobre/', 'Empresa'], ['/contactos/', 'Contactos']];
const atual = (pg, c) => (pg.caminho === c ? ' aria-current="page"' : '');

function cabecalho(pg) {
  return `<header class="topo" data-cabecalho>
  <div class="topo__barra">
    <a class="topo__marca" href="${url('/')}" aria-label="Upangue Unene, página inicial">${logotipo({ classe: 'topo__logo', largura: 120 })}</a>
    <nav class="topo__nav" aria-label="Principal">${NAV.map(([c, t]) => `<a href="${url(c)}"${atual(pg, c)}>${t}</a>`).join('')}</nav>
    <a class="botao topo__cta" href="${url('/contactos/')}">Pedir orçamento</a>
    <button class="topo__menu" type="button" data-menu-botao aria-expanded="false" aria-controls="menu">Menu</button>
  </div>
  <div class="menu" id="menu" data-menu hidden>
    <div class="menu__folha">
      <div class="menu__cab"><span class="etiqueta">Menu</span><button type="button" class="menu__fechar" data-menu-fechar aria-label="Fechar o menu">${icone('fechar')}</button></div>
      <nav class="menu__nav" aria-label="Menu">${NAV.map(([c, t]) => `<a href="${url(c)}"${atual(pg, c)}><span>${t}</span>${icone('seta')}</a>`).join('')}</nav>
      <div class="menu__acoes">
        <a class="botao" href="${url('/contactos/')}">Pedir orçamento</a>
        <a class="botao botao--linha" href="${waUrl(WA_GERAL)}" rel="noopener" target="_blank">${icone('whatsapp')}WhatsApp</a>
      </div>
    </div>
  </div>
</header>`;
}

function rodape() {
  const servs = ['pladur', 'tetos-com-luz', 'barramento-e-pintura', 'humidade', 'casas-de-banho'].map(servico);
  return `<footer class="rodape">
  <div class="legenda">
    <div class="legenda__marca">
      <a href="${url('/')}" aria-label="Upangue Unene, página inicial">${logotipo({ versao: 'inteiro', classe: 'legenda__logo', largura: 220 })}</a>
      <p>${esc(MARCA.frase)}</p>
    </div>
    <nav class="legenda__celula legenda__celula--servicos" aria-labelledby="rc-servicos"><h2 class="etiqueta" id="rc-servicos">Serviços</h2>
      <ul>${servs.map((s) => `<li><a href="${url('/servicos/')}#${s.id}">${esc(s.curto)}</a></li>`).join('')}</ul></nav>
    <nav class="legenda__celula legenda__celula--empresa" aria-labelledby="rc-empresa"><h2 class="etiqueta" id="rc-empresa">Empresa</h2>
      <ul><li><a href="${url('/obras/')}">Registo de obras</a></li><li><a href="${url('/sobre/')}">A empresa</a></li><li><a href="${url('/contactos/')}">Contactos</a></li></ul></nav>
    <div class="legenda__celula legenda__celula--contacto"><h2 class="etiqueta">Contacto</h2>
      <ul class="legenda__contactos">
        <li><a href="${url('/contactos/')}">${icone('orcamento')}Pedir orçamento</a></li>
        <li><a href="${waUrl(WA_GERAL)}" rel="noopener" target="_blank">${icone('whatsapp')}WhatsApp</a></li>
        <li><a href="${instagramUrl()}" rel="noopener" target="_blank">${icone('instagram')}Instagram</a></li>
        <li><a href="${facebookUrl()}" rel="noopener" target="_blank">${icone('facebook')}Facebook</a></li>
      </ul></div>
    <div class="legenda__fim" data-rodape-fim>
      <p>© ${ANO} ${esc(MARCA.nome)}</p>
      <nav aria-label="Informação legal"><a href="${url('/termos/')}">Termos e condições</a><a href="${url('/privacidade/')}">Política de privacidade</a>${livroReclamacoes()}</nav>
    </div>
  </div>
</footer>`;
}

// ——— peças ———
const cota = (texto) => `<span class="cota" aria-hidden="true"><span>${esc(texto)}</span></span>`;

/** Uma linha do registo de obras (tabela no computador, lista no telemóvel). */
const linhaObra = (o, { botao = false } = {}) => {
  const dentro = `<span class="registo__data">${esc(quando(o.data))}</span>
    <span class="registo__obra"><strong>${o.numero ? `Obra ${esc(o.numero)} · ` : ''}${esc(o.titulo)}</strong><span>${esc(o.local || 'Lisboa e Margem Sul')}</span></span>
    <span class="registo__servicos">${nomesServicos(o).slice(0, 2).map((n) => `<span>${esc(n)}</span>`).join('')}</span>
    <span class="registo__foto">${foto(o.fotos[0], { alt: '', sizes: '120px' })}</span>
    ${icone('seta', 'icone registo__seta')}`;
  return botao
    ? `<button class="registo__linha" type="button" data-abrir-obra="${o.id}" aria-haspopup="dialog">${dentro}</button>`
    : `<a class="registo__linha" href="${url('/obras/')}#obra=${o.id}">${dentro}</a>`;
};

// ——— páginas ———
const FIGURAS = [
  ['sala-corroios', 'Sala com perfis de luz, em Corroios', 'Sala · Corroios', 'sala-corroios'],
  ['teto-perfis', 'Teto de pé-direito duplo com perfis pretos de luz', 'Teto · perfis de luz', 'teto-perfis'],
  ['igreja', 'Igreja em Angola com teto curvo, focos e o painel da cruz', 'Igreja · Angola', 'igreja-adp'],
];
const REGISTO_INICIO = ['casa-recuperada', 'casa-de-banho-corroios', 'telhado-baixa-da-banheira', 'obra-107', 'painel-tv-lisboa'];
const SERVICOS_INICIO = ['remodelacoes', 'pladur', 'tetos-com-luz', 'barramento-e-pintura', 'humidade', 'casas-de-banho'];
const FOTO_SERVICO_INICIO = {
  'tetos-com-luz': ['tv-lareira', 'Parede de TV com nichos iluminados e uma lareira embutida'],
  'casas-de-banho': ['casa-banho-duche', 'O duche de uma casa de banho renovada'],
  telhados: ['video-telhado', 'Telhado de telha laranja com claraboias'],
  remodelacoes: ['molduras', 'Sala remodelada, com molduras na parede e um candeeiro de cristal'],
};

function inicio() {
  return `
<section class="capa">
  <p class="etiqueta">Lisboa · Margem Sul · Angola</p>
  <h1>Do início ao último acabamento.</h1>
  <p class="capa__frase">Remodelações, pladur, tetos com luz e pintura em Lisboa e na Margem Sul. Orçamento sem compromisso.</p>
  <div class="capa__botoes">
    <a class="botao botao--grande" href="${url('/contactos/')}">Pedir orçamento</a>
    <a class="botao botao--grande botao--linha" href="${url('/obras/')}">Ver o registo de obras</a>
  </div>
  <ol class="figuras">${FIGURAS.map(([f, alt, leg, id], i) => `<li>
    ${cota(quando(obra(id).data))}
    <a class="figura" href="${url('/obras/')}#obra=${id}">
      <span class="figura__foto">${i === 1 ? video('teto-perfis', { prioridade: true, rotulo: alt }) : foto(f, { alt, sizes: '(min-width: 1000px) 360px, 70vw', prioridade: true })}</span>
      <span class="figura__legenda"><span>Fig. ${String(i + 1).padStart(2, '0')}</span>${esc(leg)}</span>
    </a>
  </li>`).join('')}</ol>
</section>

<section class="secao" aria-labelledby="tc-registo">
  <div class="secao__cab"><div><p class="etiqueta">Obras recentes</p><h2 id="tc-registo">Registo de obras</h2></div><a class="ligacao" href="${url('/obras/')}">Ver todas${icone('seta')}</a></div>
  <div class="registo">
    <div class="registo__cabecalho" aria-hidden="true"><span>Data</span><span>Obra</span><span>Trabalhos</span><span></span></div>
    <ul>${REGISTO_INICIO.map(obra).map((o) => `<li>${linhaObra(o)}</li>`).join('')}</ul>
  </div>
</section>

<section class="secao" aria-labelledby="tc-servicos">
  <div class="secao__cab"><div><p class="etiqueta">Do pladur à pintura</p><h2 id="tc-servicos">Serviços</h2></div><a class="ligacao" href="${url('/servicos/')}">Ver os serviços${icone('seta')}</a></div>
  <ul class="grelha-servicos">${SERVICOS.filter((s) => SERVICOS_INICIO.includes(s.id)).map((s) => {
    const [f, alt] = FOTO_SERVICO_INICIO[s.id] || [s.foto, s.alt];
    return `<li><a class="servico-tile" href="${url('/servicos/')}#${s.id}"><span class="servico-tile__foto">${foto(f, { alt, sizes: '(min-width: 1000px) 380px, (min-width: 700px) 30vw, 62vw' })}</span><span class="servico-tile__nome">${esc(s.nome)}${icone('seta')}</span></a></li>`;
  }).join('')}</ul>
</section>

<section class="secao ficha" aria-labelledby="tc-ficha">
  <div class="ficha__foto">${foto('dono', { alt: 'O fundador da Upangue Unene num armazém de materiais', sizes: '(min-width: 800px) 320px, 92vw' })}</div>
  <div class="ficha__texto">
    <p class="etiqueta">Ficha da empresa</p>
    <h2 id="tc-ficha">${esc(SOBRE.titulo)}</h2>
    <p>${esc(SOBRE.texto[0])}</p>
    <dl class="ficha__dados">
      <div><dt>Experiência</dt><dd>Mais de 6 anos</dd></div>
      <div><dt>Zona</dt><dd>${esc(MARCA.zona)}</dd></div>
      <div><dt>Equipas</dt><dd>Portugal e Angola</dd></div>
    </dl>
    <a class="ligacao" href="${url('/sobre/')}">Conhecer a empresa${icone('seta')}</a>
  </div>
</section>`;
}

function paginaServicos() {
  return `
<header class="cabeca"><p class="etiqueta">Do pladur à pintura</p><h1>Serviços</h1><p>Fazemos a obra toda. Cada serviço leva ao pedido de orçamento, já com a escolha feita.</p></header>
<div class="servicos">
  <nav class="servicos__indice" aria-label="Os serviços"><ol>${SERVICOS.map((s) => `<li><a href="#${s.id}">${esc(s.nome)}</a></li>`).join('')}</ol></nav>
  <div class="servicos__lista">${SERVICOS.map((s) => `<section class="servico" id="${s.id}" aria-labelledby="sv-${s.id}">
    <div class="servico__foto">${foto(s.foto, { alt: s.alt, sizes: '(min-width: 1000px) 340px, 92vw' })}</div>
    <div class="servico__texto">
      <h2 id="sv-${s.id}">${esc(s.nome)}</h2>
      <p>${esc(s.frase)}</p>
      <ul class="servico__itens">${s.itens.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
      <a class="ligacao" href="${url('/contactos/')}#servico=${s.id}">Pedir orçamento${icone('seta')}</a>
    </div>
  </section>`).join('')}</div>
</div>`;
}

function paginaObras() {
  const usados = [...new Set(OBRAS.flatMap((o) => o.servicos))];
  return `
<header class="cabeca"><p class="etiqueta">${OBRAS.length} obras · 2024–2026</p><h1>Registo de obras</h1><p>As obras que mostramos no Instagram, da mais recente para a mais antiga. Toque numa linha para ver as fotografias.</p></header>
<div class="filtros" role="group" aria-label="Filtrar as obras">
  <button type="button" class="filtro" data-filtro="" aria-pressed="true">Todas</button>
  ${SERVICOS.filter((s) => usados.includes(s.id)).map((s) => `<button type="button" class="filtro" data-filtro="${s.id}" aria-pressed="false">${esc(s.curto)}</button>`).join('')}
  <button type="button" class="filtro" data-filtro="angola" aria-pressed="false">Angola</button>
</div>
<div class="registo registo--pagina">
  <div class="registo__cabecalho" aria-hidden="true"><span>Data</span><span>Obra</span><span>Trabalhos</span><span></span></div>
  <ul data-obras>${OBRAS.map((o) => `<li data-tags="${o.servicos.join(' ')}${o.local === 'Angola' ? ' angola' : ''}">${linhaObra(o, { botao: true })}</li>`).join('')}</ul>
  <p class="obras__vazio" data-obras-vazio hidden>Ainda não há obras deste tipo aqui.</p>
</div>
${templatesObras()}
${janelaObra()}`;
}

function paginaSobre() {
  const igreja = obra('igreja-adp');
  return `
<section class="sobre">
  <div class="sobre__foto">${foto('dono', { alt: 'O fundador da Upangue Unene num armazém de materiais, de colete', sizes: '(min-width: 900px) 420px, 92vw', prioridade: true })}</div>
  <div class="sobre__texto">
    <p class="etiqueta">Ficha da empresa</p>
    <h1>${esc(SOBRE.titulo)}</h1>
    <p class="sobre__frase">${esc(SOBRE.frase)}</p>
    ${SOBRE.texto.map((p) => `<p>${esc(p)}</p>`).join('')}
    <dl class="ficha__dados">
      <div><dt>Empresa</dt><dd>${esc(MARCA.empresa.nome)}</dd></div>
      <div><dt>Experiência</dt><dd>Mais de 6 anos</dd></div>
      <div><dt>Zona</dt><dd>${esc(MARCA.zona)}</dd></div>
      <div><dt>Equipas</dt><dd>Portugal e Angola</dd></div>
      <div><dt>Disponível</dt><dd>24 horas por dia</dd></div>
    </dl>
  </div>
</section>
<blockquote class="citacao"><p>«${esc(SOBRE.citacao)}»</p></blockquote>
<section class="angola" aria-labelledby="tc-angola">
  <div class="angola__foto">${cota('Angola')}${foto('igreja', { alt: 'A igreja ADP, em Angola, depois da obra', sizes: '(min-width: 800px) 360px, 92vw' })}</div>
  <div class="angola__texto">
    <p class="etiqueta">Também em Angola</p>
    <h2 id="tc-angola">${esc(igreja.titulo)}</h2>
    <p>${esc(igreja.texto)}</p>
    <a class="ligacao" href="${url('/obras/')}#obra=${igreja.id}">Ver a obra${icone('seta')}</a>
  </div>
</section>
<section class="onde" aria-labelledby="tc-onde">
  <h2 id="tc-onde">Onde trabalhamos</h2>
  <p>${esc(SOBRE.onde)}</p>
  <ul class="onde__locais">${MARCA.localidades.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
</section>`;
}

function paginaContactos() {
  return `
<header class="cabeca"><p class="etiqueta">Orçamento sem compromisso</p><h1>${esc(CONTACTOS.titulo)}</h1><p>${esc(CONTACTOS.frase)}</p></header>
<div class="contactos">
  <div class="contactos__form">${formOrcamento()}</div>
  <aside class="contactos__lado" aria-label="Outras formas de contacto">
    <h2 class="etiqueta">Fale connosco</h2>
    <div class="canais">${CANAIS().map((c) => canalHtml(c, 'canal')).join('')}</div>
    <h2 class="etiqueta">Como funciona</h2>
    <dl class="ficha__dados ficha__dados--como">${CONTACTOS.comoFunciona.map((l) => `<div><dt>${esc(l.t)}</dt><dd>${esc(l.d)}</dd></div>`).join('')}</dl>
    ${identificacaoLinha()}
  </aside>
</div>`;
}

const legal = (d) => `<article class="texto-legal"><p class="etiqueta">Documento</p><h1>${esc(d.titulo)}</h1><p class="texto-legal__frase">${esc(d.frase)}</p>${d.html()}</article>`;
const erro = () => `<section class="erro"><p class="etiqueta">Erro 404</p><h1>${esc(ERRO.titulo)}</h1><p>${esc(ERRO.frase)}</p>
  <div class="capa__botoes"><a class="botao" href="${url('/')}">Ir para o início</a><a class="botao botao--linha" href="${url('/obras/')}">Ver o registo de obras</a></div></section>`;

export const variante = {
  nome: 'Planta',
  tema: '#FFFFFF',
  fontes: ['ibm-plex-sans.woff2', 'ibm-plex-mono-500.woff2'],
  cabecalho,
  rodape,
  paginas: () => [
    { caminho: '/', id: 'inicio', inicio: true, corpo: inicio(), ld: ldInicio() },
    { caminho: '/servicos/', id: 'servicos', titulo: 'Serviços', descricao: 'Pladur, tetos com luz, barramento e pintura, humidade, piso flutuante, molduras, casas de banho e telhados, em Lisboa e na Margem Sul.', corpo: paginaServicos(), ld: ldMigalhas('Serviços', '/servicos/') },
    { caminho: '/obras/', id: 'obras', titulo: 'Registo de obras', descricao: 'Obras da Upangue Unene em Lisboa, na Margem Sul e em Angola: tetos com luz, pladur, casas de banho, pintura e remodelações completas.', corpo: paginaObras(), ld: ldMigalhas('Obras', '/obras/') },
    { caminho: '/sobre/', id: 'sobre', titulo: 'A empresa', descricao: SOBRE.frase, corpo: paginaSobre(), ld: ldMigalhas('A empresa', '/sobre/') },
    { caminho: '/contactos/', id: 'contactos', titulo: 'Contactos e orçamentos', descricao: 'Peça o seu orçamento sem compromisso pelo WhatsApp ou pelo telefone. Lisboa e Margem Sul.', corpo: paginaContactos(), ld: ldMigalhas('Contactos', '/contactos/') },
    { caminho: '/termos/', id: 'legal', titulo: TERMOS.titulo, descricao: TERMOS.frase, corpo: legal(TERMOS), indexar: false },
    { caminho: '/privacidade/', id: 'legal', titulo: PRIVACIDADE.titulo, descricao: PRIVACIDADE.frase, corpo: legal(PRIVACIDADE), indexar: false },
    { caminho: '/404.html', id: 'erro', titulo: 'Página não encontrada', corpo: erro(), indexar: false },
  ],
};
