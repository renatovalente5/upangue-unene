// O conteúdo que as três propostas partilham (cada uma arruma-o à sua maneira): os textos da marca, o pedido de
// orçamento pelo WhatsApp, a galeria de cada obra e as páginas legais. Tudo vem do Instagram, das falas dos vídeos,
// do Fixando e do registo da empresa (fontes em content/*.json); o que a marca ainda não disse aparece
// «[por confirmar: …]» (só na pré-visualização). A identificação NÃO vai no rodapé: Contactos, Termos e Privacidade.
import { ralHtml, destinatariosHtml, DIREITOS, CNPD_URL, LIVRO_URL } from '../legal-comum/index.mjs';
import {
  MARCA, SERVICOS, OBRAS, esc, url, porConfirmar, waUrl, WA_GERAL, telUrl, NOTA_CHAMADA, instagramUrl, facebookUrl,
  icone, foto, video, servico, ondeQuando, altObra, nomesServicos, quandoLongo,
} from './util.mjs';

const e = MARCA.empresa;

// ——— factos curtos (cada proposta escolhe onde os põe, uma vez só) ———
export const FACTOS = [
  { id: 'orcamento', icone: 'orcamento', t: 'Orçamento sem compromisso', d: 'Por mensagem ou depois de vermos o espaço.' },
  { id: 'anos', icone: 'capacete', t: 'Mais de 6 anos de obra', d: 'Remodelações e acabamentos, do início ao fim.' },
  { id: 'paises', icone: 'globo', t: 'Portugal e Angola', d: 'Equipas em Lisboa, na Margem Sul e em Angola.' },
];

export const SOBRE = {
  titulo: 'Quem somos',
  frase: 'Uma empresa de remodelação e acabamentos, com equipas em Portugal e em Angola.',
  texto: [
    'A Upangue Unene começou com um jovem angolano que deixou a família por uns anos e veio para Portugal aprender o ofício e empreender. Trabalha em obras há mais de seis anos e hoje tem equipas em Lisboa, na Margem Sul e em Angola.',
    'Fazemos a obra toda, do pladur à pintura: estrutura, placas, barramento, luz, piso e os últimos acabamentos. Com organização, com a obra limpa e com um resultado que valorize o seu espaço.',
  ],
  citacao: MARCA.lema,
  factos: [
    { t: 'Mais de 6 anos', d: 'de remodelações e acabamentos' },
    { t: 'Portugal e Angola', d: 'equipas nos dois países' },
    { t: '24 horas por dia', d: 'disponíveis para o atender' },
  ],
  onde: 'Trabalhamos sobretudo em Lisboa e na Margem Sul, e também noutras zonas do país e em Angola.',
};

export const CONTACTOS = {
  titulo: 'Pedir orçamento',
  frase: 'Diga-nos o que quer fazer e onde. Respondemos com um orçamento sem compromisso.',
  comoFunciona: [
    { icone: 'orcamento', t: 'Orçamento sem compromisso', d: 'Por mensagem ou depois de vermos o espaço.' },
    { icone: 'check', t: 'Adjudicação', d: 'Na adjudicação paga 50 % do valor.' },
    { icone: 'relogio', t: 'Pagamento', d: 'Em dinheiro, por Multibanco ou por MB WAY.' },
  ],
};

/** Os canais de contacto (WhatsApp só como ligação; o telefone com a nota do custo da chamada). */
export const CANAIS = () => [
  { id: 'whatsapp', icone: 'whatsapp', t: 'WhatsApp', d: 'Enviar uma mensagem', href: waUrl(WA_GERAL), externo: true },
  { id: 'telefone', icone: 'telefone', t: 'Telefone', d: MARCA.telefone, nota: NOTA_CHAMADA, href: telUrl() },
  { id: 'instagram', icone: 'instagram', t: 'Instagram', d: '@' + MARCA.instagram, href: instagramUrl(), externo: true },
  { id: 'facebook', icone: 'facebook', t: 'Facebook', d: 'Upangue Unene', href: facebookUrl(), externo: true },
];

export const canalHtml = (c, classe) => `<a class="${classe}" href="${esc(c.href)}"${c.externo ? ' rel="noopener" target="_blank"' : ''}>
  <span class="${classe}__icone">${icone(c.icone)}</span>
  <span class="${classe}__texto"><strong>${esc(c.t)}</strong><span>${esc(c.d)}${c.nota ? ' ' + c.nota : ''}</span></span>
  ${icone('seta', `icone ${classe}__seta`)}
</a>`;

/** A linha discreta com quem é a empresa (a lei pede acesso fácil; o rodapé não a leva). */
export const identificacaoLinha = () => `<p class="identificacao-linha">${esc(e.nome)} · NIF ${esc(e.nif)} · Sede: ${esc(e.morada)}</p>`;

export const identificacao = () => `<ul class="identificacao">
  <li><span>Empresa</span> ${esc(e.nome)}</li>
  <li><span>NIF</span> ${esc(e.nif)}</li>
  <li><span>Sede</span> ${esc(e.morada)}</li>
  <li><span>Telefone</span> <a href="${telUrl()}">${esc(MARCA.telefone)}</a> ${NOTA_CHAMADA}</li>
  <li><span>Email</span> ${MARCA.email ? `<a href="mailto:${esc(MARCA.email)}">${esc(MARCA.email)}</a>` : porConfirmar('email')}</li>
</ul>`;

// ——— o pedido de orçamento (o site.js escreve a mensagem e abre o WhatsApp; nada fica guardado no site) ———
export function formOrcamento({ classe = 'orcamento', titulo = 'O que precisa de fazer?' } = {}) {
  const chips = SERVICOS.map((s) => `<label class="${classe}__chip"><input type="checkbox" name="servico" value="${esc(s.id)}" data-nome="${esc(s.curto)}"><span>${esc(s.curto)}</span></label>`).join('');
  return `<form class="${classe}" data-orcamento action="${waUrl(WA_GERAL)}" method="get" novalidate>
  <fieldset class="${classe}__grupo">
    <legend class="${classe}__rotulo">${esc(titulo)}</legend>
    <div class="${classe}__chips">${chips}</div>
  </fieldset>
  <div class="${classe}__campos">
    <label class="${classe}__campo"><span class="${classe}__rotulo">Onde é a obra?</span><input name="local" type="text" autocomplete="address-level2" placeholder="Ex.: Seixal" maxlength="80"></label>
    <label class="${classe}__campo"><span class="${classe}__rotulo">O seu nome</span><input name="nome" type="text" autocomplete="name" maxlength="80"></label>
  </div>
  <label class="${classe}__campo"><span class="${classe}__rotulo">Conte-nos um pouco</span><textarea name="descricao" rows="4" maxlength="800" placeholder="Ex.: teto falso com sanca e luz numa sala de 20 m²"></textarea></label>
  <div class="${classe}__fim">
    <button class="${classe}__enviar" type="submit">${icone('whatsapp')}<span>Enviar pelo WhatsApp</span></button>
    <p class="${classe}__nota">Abre o WhatsApp com a mensagem escrita. Pode juntar fotografias na conversa.</p>
  </div>
</form>`;
}

// ——— a galeria de cada obra (abre numa janela; o site.js copia o <template>) ———
export function templatesObras({ classe = 'galeria' } = {}) {
  return OBRAS.map((o) => {
    const fotos = o.fotos.map((n, i) => `<figure class="${classe}__foto${o.antes === n ? ` ${classe}__foto--antes` : ''}">
      ${foto(n, { alt: altObra(o, n), sizes: '(min-width: 900px) 60vw, 92vw' })}
      ${o.antes === n ? `<figcaption>Antes</figcaption>` : i === 0 && o.antes ? '<figcaption>Depois</figcaption>' : ''}
    </figure>`).join('');
    const vid = o.video ? `<figure class="${classe}__foto ${classe}__foto--video">${video(o.video, { rotulo: `${o.titulo} em vídeo` })}</figure>` : '';
    const servs = o.servicos.map((id) => `<li>${esc(servico(id).curto)}</li>`).join('');
    return `<template id="obra-${o.id}">
  <div class="${classe}" data-galeria>
    <div class="${classe}__fotos">${vid}${fotos}</div>
    <div class="${classe}__texto">
      <p class="${classe}__onde">${o.numero ? `Obra ${esc(o.numero)} · ` : ''}${esc(ondeQuando(o))}</p>
      <h2 class="${classe}__titulo" id="obra-${o.id}-titulo">${esc(o.titulo)}</h2>
      <p>${esc(o.texto)}</p>
      <ul class="${classe}__servicos">${servs}</ul>
      <a class="${classe}__acao" href="${url('/contactos/')}#servico=${esc(o.servicos[0])}">Pedir um orçamento parecido ${icone('seta')}</a>
    </div>
  </div>
</template>`;
  }).join('\n');
}

/** A janela onde as obras se abrem (uma por página). */
export const janelaObra = (classe = 'janela') => `<dialog class="${classe}" data-janela aria-label="Obra">
  <button class="${classe}__fechar" type="button" data-fechar aria-label="Fechar">${icone('fechar')}</button>
  <div class="${classe}__corpo" data-janela-corpo></div>
</dialog>`;

// ——— páginas legais (iguais nas três; noindex e fora do mapa do site) ———
export const TERMOS = {
  titulo: 'Termos e condições',
  frase: 'As condições dos orçamentos e das obras da Upangue Unene.',
  html: () => `
<h2>1. Quem somos</h2>
${identificacao()}
<h2>2. Orçamentos</h2>
<p>Os orçamentos são gratuitos e sem compromisso. Fazemo-los por mensagem, a partir das fotografias e das medidas que nos envia, ou depois de vermos o espaço. Cada orçamento descreve os trabalhos, os materiais, o prazo e o preço com IVA, e é válido ${porConfirmar('validade do orçamento (dias)')}.</p>
<h2>3. Adjudicação e pagamento</h2>
<p>Na adjudicação paga 50 % do valor do orçamento; o restante paga-se ${porConfirmar('quando: no fim da obra ou por fases')}. Aceitamos dinheiro, Multibanco e MB WAY. Passamos fatura de todos os pagamentos.</p>
<h2>4. Alterações à obra</h2>
<p>O que mudar durante a obra (trabalhos a mais ou a menos) fica combinado por escrito, com o preço, antes de ser feito.</p>
<h2>5. Litígios e reclamações</h2>
${ralHtml({ ambito: 'nacional' })}
<p>Pode também usar o <a href="${LIVRO_URL}" rel="noopener" target="_blank">Livro de Reclamações Eletrónico</a>.</p>`,
};

export const PRIVACIDADE = {
  titulo: 'Política de privacidade',
  frase: 'Que dados tratamos, para quê, e os seus direitos.',
  html: () => `
<h2>Quem trata os dados</h2>
${identificacao()}
<h2>Que dados e para quê</h2>
<ul>
  <li><strong>Pedidos de orçamento e mensagens:</strong> o nome, o número de telefone, o local da obra, as fotografias e o que nos escreve no WhatsApp, por telefone, no Instagram ou no Facebook, para responder e fazer o orçamento (diligências pré-contratuais). Guardamos estas mensagens até 12 meses depois da última troca.</li>
  <li><strong>Obras:</strong> o nome, a morada da obra, o contacto e o NIF, para fazer a obra e passar as faturas (execução do contrato e obrigações fiscais). As faturas guardam-se 10 anos, como a lei fiscal obriga.</li>
  <li><strong>Este site</strong> não usa cookies nem estatísticas. O formulário do orçamento não guarda nada: só escreve a mensagem e abre o WhatsApp, onde decide se a envia.</li>
</ul>
<h2>A quem os damos</h2>
${destinatariosHtml({ alojamento: 'github-pages', whatsapp: true, instagram: true, facebookPage: true }, { formato: 'lista' })}
<h2>Os seus direitos</h2>
<div class="direitos">
<p>Pode exercer os seus direitos pelo WhatsApp, pelo telefone ${esc(MARCA.telefone)} ${NOTA_CHAMADA} ou por email (${MARCA.email ? esc(MARCA.email) : porConfirmar('email')}). Respondemos no prazo de um mês (RGPD, art. 12.º, n.º 3).</p>
<ul>${DIREITOS.map((d) => `<li><strong>${esc(d.nome)}</strong>: ${esc(d.descricao)}</li>`).join('')}</ul>
<p>Se achar que o tratamento não cumpre a lei, pode reclamar à Comissão Nacional de Proteção de Dados: <a href="${CNPD_URL}" target="_blank" rel="noopener">cnpd.pt</a>.</p>
</div>`,
};

export const ERRO = {
  titulo: 'Esta página não existe.',
  frase: 'Pode ter mudado de sítio. Volte ao início ou veja as obras.',
};

/** As fotografias das obras para o início (as mais bonitas primeiro). */
export const OBRAS_DESTAQUE = ['sala-corroios', 'igreja-adp', 'casa-de-banho-corroios', 'teto-perfis', 'painel-tv-lisboa', 'divisoria-amora', 'hall-lisboa', 'molduras-lisboa'];

export { SERVICOS, OBRAS, nomesServicos, quandoLongo };
