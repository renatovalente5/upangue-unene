// Proposta B «Betão»: escura e forte, como as capas que a Upangue Unene publica (fundo negro-azulado, laranja,
// títulos altos e estreitos em maiúsculas). O cabeçalho e o rodapé são brancos, porque o logótipo é escuro.
// Anek Latin: estreita nos títulos, normal no texto. Capa com três vídeos de obras lado a lado; números; serviços em
// placas com a fotografia inteira; antes e depois colados; quem somos numa faixa.
import { livroReclamacoes } from '../legal-comum/index.mjs';
import {
  MARCA, SERVICOS, OBRAS, esc, url, icone, foto, video, logotipo, waUrl, WA_GERAL, instagramUrl, facebookUrl, telUrl,
  ondeQuando, servico, obra, ANO, NOTA_CHAMADA,
} from './util.mjs';
import {
  SOBRE, CONTACTOS, CANAIS, canalHtml, identificacaoLinha, formOrcamento, templatesObras, janelaObra,
  TERMOS, PRIVACIDADE, ERRO,
} from './conteudo.mjs';
import { ldInicio, ldMigalhas } from './layout.mjs';

const NAV = [['/servicos/', 'Serviços'], ['/obras/', 'Obras'], ['/sobre/', 'Empresa']];
const atual = (pg, c) => (pg.caminho === c ? ' aria-current="page"' : '');

function cabecalho(pg) {
  return `<header class="topo" data-cabecalho>
  <div class="topo__barra">
    <a class="topo__marca" href="${url('/')}" aria-label="Upangue Unene, página inicial">${logotipo({ classe: 'topo__logo', largura: 124 })}</a>
    <nav class="topo__nav" aria-label="Principal">${NAV.map(([c, t]) => `<a href="${url(c)}"${atual(pg, c)}>${t}</a>`).join('')}</nav>
    <a class="topo__ligar" href="${telUrl()}" aria-label="Ligar para ${esc(MARCA.telefone)} (chamada para a rede móvel nacional)">${icone('telefone')}</a>
    <a class="botao topo__cta" href="${url('/contactos/')}"${atual(pg, '/contactos/')}>Pedir orçamento${icone('seta')}</a>
    <button class="topo__menu" type="button" data-menu-botao aria-expanded="false" aria-controls="menu"><span>Menu</span>${icone('menu')}</button>
  </div>
  <div class="menu" id="menu" data-menu hidden>
    <div class="menu__cab"><span class="rotulo">Menu</span><button type="button" class="menu__fechar" data-menu-fechar aria-label="Fechar o menu">${icone('fechar')}</button></div>
    <nav class="menu__nav" aria-label="Menu">
      ${NAV.map(([c, t]) => `<a href="${url(c)}"${atual(pg, c)}>${t}</a>`).join('')}
      <a href="${url('/contactos/')}"${atual(pg, '/contactos/')}>Contactos</a>
    </nav>
    <div class="menu__acoes">
      <a class="botao" href="${url('/contactos/')}">Pedir orçamento${icone('seta')}</a>
      <a class="botao botao--fantasma" href="${waUrl(WA_GERAL)}" rel="noopener" target="_blank">${icone('whatsapp')}WhatsApp</a>
    </div>
  </div>
</header>`;
}

function rodape() {
  const servs = ['pladur', 'tetos-com-luz', 'barramento-e-pintura', 'humidade', 'casas-de-banho', 'telhados'].map(servico);
  return `<footer class="rodape">
  <div class="rodape__cima">
    <div class="rodape__marca">
      <a href="${url('/')}" aria-label="Upangue Unene, página inicial">${logotipo({ versao: 'inteiro', classe: 'rodape__logo', largura: 230 })}</a>
      <p>${esc(MARCA.frase)}</p>
    </div>
    <nav class="rodape__col" aria-labelledby="rb-servicos"><h2 id="rb-servicos">Serviços</h2>
      <ul>${servs.map((s) => `<li><a href="${url('/servicos/')}#${s.id}">${esc(s.curto)}</a></li>`).join('')}</ul></nav>
    <nav class="rodape__col" aria-labelledby="rb-empresa"><h2 id="rb-empresa">Empresa</h2>
      <ul><li><a href="${url('/obras/')}">Obras</a></li><li><a href="${url('/sobre/')}">Quem somos</a></li><li><a href="${url('/contactos/')}">Contactos</a></li></ul></nav>
    <div class="rodape__col"><h2>Siga as obras</h2>
      <div class="rodape__redes">
        <a href="${instagramUrl()}" rel="noopener" target="_blank">${icone('instagram')}<span>Instagram</span></a>
        <a href="${facebookUrl()}" rel="noopener" target="_blank">${icone('facebook')}<span>Facebook</span></a>
        <a href="${waUrl(WA_GERAL)}" rel="noopener" target="_blank">${icone('whatsapp')}<span>WhatsApp</span></a>
      </div>
    </div>
  </div>
  <div class="rodape__fim" data-rodape-fim>
    <p>© ${ANO} ${esc(MARCA.nome)}</p>
    <nav aria-label="Informação legal"><a href="${url('/termos/')}">Termos e condições</a><a href="${url('/privacidade/')}">Política de privacidade</a>${livroReclamacoes()}</nav>
  </div>
</footer>`;
}

// ——— peças ———
const SERVICOS_INICIO = [
  ['pladur', 'divisoria'], ['tetos-com-luz', 'sala-corroios'], ['barramento-e-pintura', 'hall-cinzento'],
  ['humidade', 'placas-hidrofugas'], ['casas-de-banho', 'casa-banho'], ['molduras-e-revestimentos', 'molduras'],
];
const placaServico = (s, f = s.foto) => `<li><a class="placa" href="${url('/servicos/')}#${s.id}">
  <span class="placa__foto">${foto(f, { alt: s.alt, sizes: '(min-width: 1000px) 400px, 50vw' })}</span>
  <span class="placa__nome">${esc(s.nome)}${icone('seta')}</span>
</a></li>`;

const cartaoObra = (o) => `<button class="obra" type="button" data-abrir-obra="${o.id}" aria-haspopup="dialog">
  <span class="obra__foto">${foto(o.fotos[0], { alt: '', sizes: '(min-width: 1000px) 400px, (min-width: 600px) 46vw, 92vw' })}${o.video ? `<span class="obra__video">${icone('play')}Vídeo</span>` : ''}</span>
  <span class="obra__titulo">${esc(o.titulo)}</span>
  <span class="obra__onde">${o.numero ? `Obra ${esc(o.numero)} · ` : ''}${esc(ondeQuando(o))}</span>
</button>`;

// ——— páginas ———
function inicio() {
  const reels = [
    ['teto-perfis', 'Perfis de luz', 'obras/#obra=teto-perfis'],
    ['igreja', 'Igreja, Angola', 'obras/#obra=igreja-adp'],
    ['telhado', 'Telhado', 'obras/#obra=telhado-baixa-da-banheira'],
  ];
  return `
<section class="capa">
  <div class="capa__texto">
    <p class="rotulo">Construção e remodelação</p>
    <h1>Transformamos o velho em novo.</h1>
    <p class="capa__frase">Pladur, tetos com luz, pintura e remodelações completas em Lisboa e na Margem Sul — do início ao último acabamento.</p>
    <div class="capa__botoes">
      <a class="botao botao--grande" href="${url('/contactos/')}">Pedir orçamento${icone('seta')}</a>
      <a class="botao botao--grande botao--fantasma" href="${url('/obras/')}">Ver obras</a>
    </div>
  </div>
  <ul class="capa__reels" aria-label="Obras em vídeo">${reels.map(([v, t, h], i) => `<li><a class="reel" href="${url('/' + h)}">
    ${video(v, { prioridade: i === 0, rotulo: t })}
    <span class="reel__nome">${esc(t)}</span>
  </a></li>`).join('')}</ul>
</section>

<ul class="numeros" aria-label="A Upangue Unene em números">
  <li><strong>6+</strong><span>anos de obra</span></li>
  <li><strong>2</strong><span>países: Portugal e Angola</span></li>
  <li><strong>24/24</strong><span>horas disponíveis</span></li>
</ul>

<section class="secao" aria-labelledby="tb-servicos">
  <div class="secao__cab"><h2 id="tb-servicos">O que fazemos</h2><a class="ligacao" href="${url('/servicos/')}">Todos os serviços${icone('seta')}</a></div>
  <ul class="placas">${SERVICOS_INICIO.map(([id, f]) => placaServico(servico(id), f)).join('')}</ul>
</section>

<section class="secao antes" aria-labelledby="tb-antes">
  <div class="secao__cab"><h2 id="tb-antes">Antes e depois</h2><a class="ligacao" href="${url('/obras/')}#obra=casa-recuperada">Ver a obra${icone('seta')}</a></div>
  <div class="antes__par">
    <figure>${foto('casa-antes', { alt: 'A casa antes da obra: fachada degradada e telhado velho', sizes: '(min-width: 1000px) 600px, 50vw' })}<figcaption>Antes</figcaption></figure>
    <figure>${foto('casa-depois', { alt: 'A mesma casa depois da obra: fachada pintada de branco', sizes: '(min-width: 1000px) 600px, 50vw' })}<figcaption>Depois</figcaption></figure>
  </div>
  <p class="antes__texto">${esc(obra('casa-recuperada').texto)}</p>
</section>

<section class="secao faixa" aria-labelledby="tb-quem">
  <div class="faixa__foto">${foto('dono', { alt: 'O fundador da Upangue Unene num armazém de materiais', sizes: '(min-width: 800px) 300px, 40vw' })}</div>
  <div class="faixa__texto">
    <h2 id="tb-quem">Quem somos</h2>
    <p>${esc(SOBRE.texto[0])}</p>
    <a class="ligacao" href="${url('/sobre/')}">Conhecer a empresa${icone('seta')}</a>
  </div>
</section>`;
}

function paginaServicos() {
  return `
<header class="cabeca"><p class="rotulo">Do pladur à pintura</p><h1>Serviços</h1><p>Fazemos a obra toda. Escolha um serviço para pedir o orçamento.</p></header>
<ol class="painel-lista">${SERVICOS.map((s) => `<li id="${s.id}">
  <a class="painel" href="${url('/contactos/')}#servico=${s.id}">
    <span class="painel__foto">${foto(s.foto, { alt: s.alt, sizes: '(min-width: 900px) 50vw, 92vw' })}</span>
    <span class="painel__texto">
      <strong class="painel__nome">${esc(s.nome)}</strong>
      <span class="painel__frase">${esc(s.frase)}</span>
      <span class="painel__itens">${s.itens.map((i) => `<span>${esc(i)}</span>`).join('')}</span>
      <span class="painel__acao">Pedir orçamento${icone('seta')}</span>
    </span>
  </a>
</li>`).join('')}</ol>`;
}

function paginaObras() {
  const usados = [...new Set(OBRAS.flatMap((o) => o.servicos))];
  return `
<header class="cabeca"><p class="rotulo">Lisboa · Margem Sul · Angola</p><h1>Obras</h1><p>Fotografias e vídeos das obras, tal como as mostramos no Instagram.</p></header>
<div class="filtros" role="group" aria-label="Filtrar as obras">
  <button type="button" class="filtro" data-filtro="" aria-pressed="true">Todas</button>
  ${SERVICOS.filter((s) => usados.includes(s.id)).map((s) => `<button type="button" class="filtro" data-filtro="${s.id}" aria-pressed="false">${esc(s.curto)}</button>`).join('')}
  <button type="button" class="filtro" data-filtro="angola" aria-pressed="false">Angola</button>
</div>
<ul class="obras" data-obras>${OBRAS.map((o) => `<li data-tags="${o.servicos.join(' ')}${o.local === 'Angola' ? ' angola' : ''}">${cartaoObra(o)}</li>`).join('')}</ul>
<p class="obras__vazio" data-obras-vazio hidden>Ainda não há obras deste tipo aqui.</p>
${templatesObras()}
${janelaObra()}`;
}

function paginaSobre() {
  const igreja = obra('igreja-adp');
  return `
<section class="sobre">
  <div class="sobre__texto">
    <p class="rotulo">${esc(MARCA.empresa.nome)}</p>
    <h1>${esc(SOBRE.titulo)}</h1>
    <p class="sobre__frase">${esc(SOBRE.frase)}</p>
    ${SOBRE.texto.map((p) => `<p>${esc(p)}</p>`).join('')}
  </div>
  <div class="sobre__foto">${foto('dono', { alt: 'O fundador da Upangue Unene num armazém de materiais, de colete', sizes: '(min-width: 900px) 460px, 92vw', prioridade: true })}</div>
</section>
<blockquote class="citacao"><p>${esc(SOBRE.citacao)}</p></blockquote>
<ul class="numeros numeros--sobre">${SOBRE.factos.map((f) => `<li><strong>${esc(f.t)}</strong><span>${esc(f.d)}</span></li>`).join('')}</ul>
<section class="angola" aria-labelledby="tb-angola">
  <div class="angola__video">${video('igreja', { rotulo: 'A igreja ADP, em Angola, acabada' })}</div>
  <div class="angola__texto">
    <p class="rotulo">Também em Angola</p>
    <h2 id="tb-angola">${esc(igreja.titulo)}</h2>
    <p>${esc(igreja.texto)}</p>
    <a class="ligacao" href="${url('/obras/')}#obra=${igreja.id}">Ver a obra${icone('seta')}</a>
  </div>
</section>
<section class="onde" aria-labelledby="tb-onde">
  <h2 id="tb-onde">Onde trabalhamos</h2>
  <p>${esc(SOBRE.onde)}</p>
  <ul class="onde__locais">${MARCA.localidades.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
</section>`;
}

function paginaContactos() {
  return `
<header class="cabeca"><p class="rotulo">Sem compromisso</p><h1>${esc(CONTACTOS.titulo)}</h1><p>${esc(CONTACTOS.frase)}</p></header>
<div class="contactos">
  <div class="contactos__form">${formOrcamento()}</div>
  <aside class="contactos__lado" aria-label="Outras formas de contacto">
    <h2>Fale connosco</h2>
    <div class="canais">${CANAIS().map((c) => canalHtml(c, 'canal')).join('')}</div>
    <h2>Como funciona</h2>
    <ul class="como">${CONTACTOS.comoFunciona.map((l) => `<li><strong>${esc(l.t)}</strong><span>${esc(l.d)}</span></li>`).join('')}</ul>
    ${identificacaoLinha()}
  </aside>
</div>`;
}

const legal = (d) => `<article class="texto-legal"><h1>${esc(d.titulo)}</h1><p class="texto-legal__frase">${esc(d.frase)}</p>${d.html()}</article>`;
const erro = () => `<section class="erro"><p class="rotulo">Erro 404</p><h1>${esc(ERRO.titulo)}</h1><p>${esc(ERRO.frase)}</p>
  <div class="capa__botoes"><a class="botao" href="${url('/')}">Ir para o início${icone('seta')}</a><a class="botao botao--fantasma" href="${url('/obras/')}">Ver obras</a></div></section>`;

export const variante = {
  nome: 'Betão',
  tema: '#FFFFFF',
  fontes: ['anek-latin.woff2'],
  cabecalho,
  rodape,
  paginas: () => [
    { caminho: '/', id: 'inicio', inicio: true, corpo: inicio(), ld: ldInicio() },
    { caminho: '/servicos/', id: 'servicos', titulo: 'Serviços', descricao: 'Pladur, tetos com luz, barramento e pintura, humidade, piso flutuante, molduras, casas de banho e telhados, em Lisboa e na Margem Sul.', corpo: paginaServicos(), ld: ldMigalhas('Serviços', '/servicos/') },
    { caminho: '/obras/', id: 'obras', titulo: 'Obras', descricao: 'Obras da Upangue Unene em Lisboa, na Margem Sul e em Angola: tetos com luz, pladur, casas de banho, pintura e remodelações completas.', corpo: paginaObras(), ld: ldMigalhas('Obras', '/obras/') },
    { caminho: '/sobre/', id: 'sobre', titulo: 'Quem somos', descricao: SOBRE.frase, corpo: paginaSobre(), ld: ldMigalhas('Quem somos', '/sobre/') },
    { caminho: '/contactos/', id: 'contactos', titulo: 'Contactos e orçamentos', descricao: 'Peça o seu orçamento sem compromisso pelo WhatsApp ou pelo telefone. Lisboa e Margem Sul.', corpo: paginaContactos(), ld: ldMigalhas('Contactos', '/contactos/') },
    { caminho: '/termos/', id: 'legal', titulo: TERMOS.titulo, descricao: TERMOS.frase, corpo: legal(TERMOS), indexar: false },
    { caminho: '/privacidade/', id: 'legal', titulo: PRIVACIDADE.titulo, descricao: PRIVACIDADE.frase, corpo: legal(PRIVACIDADE), indexar: false },
    { caminho: '/404.html', id: 'erro', titulo: 'Página não encontrada', corpo: erro(), indexar: false },
  ],
};
export { NOTA_CHAMADA };
