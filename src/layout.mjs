// O esqueleto de todas as páginas: <head>, cabeçalho e rodapé da proposta, e a barrinha para trocar de proposta.
import { CFG, MARCA, esc, asset, absoluto, absolutoAsset, telUrl, instagramUrl, facebookUrl } from './util.mjs';

export const PROPOSTAS = { a: 'Prumo', b: 'Betão', c: 'Planta' };

function propostas(caminho) {
  if (!CFG.previa || !CFG.propostas) return '';
  const links = Object.entries(CFG.propostas).map(([v, base]) => {
    const atual = v === CFG.variante;
    return `<a href="${base}${caminho}"${atual ? ' aria-current="true"' : ''}><strong>${v.toUpperCase()}</strong> ${esc(PROPOSTAS[v])}</a>`;
  }).join('');
  return `<aside class="propostas" data-fixo aria-label="As três propostas do site"><span>Site</span>${links}</aside>`;
}

export function documento(v, pg) {
  const nome = MARCA.nome;
  const titulo = pg.inicio ? `${nome} — remodelações e acabamentos em Lisboa e na Margem Sul` : `${pg.titulo} · ${nome}`;
  const descricao = pg.descricao || MARCA.descricao;
  const imagem = pg.imagem || absolutoAsset(`/assets/marca/partilha-${CFG.variante}.jpg`);
  const indexar = !CFG.previa && pg.indexar !== false;
  const ld = (pg.ld || []).map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('\n');
  const q = `?v=${CFG.versao}`;
  return `<!doctype html>
<html lang="pt-PT" class="v-${CFG.variante}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(descricao)}">
${indexar ? `<link rel="canonical" href="${absoluto(pg.caminho)}">` : '<meta name="robots" content="noindex, nofollow">'}
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_PT">
<meta property="og:site_name" content="${esc(nome)}">
<meta property="og:title" content="${esc(pg.inicio ? nome : pg.titulo)}">
<meta property="og:description" content="${esc(descricao)}">
<meta property="og:url" content="${absoluto(pg.caminho)}">
<meta property="og:image" content="${imagem}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="${v.tema}">
<link rel="icon" href="${asset('/assets/marca/favicon.ico')}" sizes="48x48">
<link rel="icon" href="${asset('/assets/marca/icone-192.png')}" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="${asset('/assets/marca/icone-180.png')}">
${v.fontes.map((f) => `<link rel="preload" href="${asset('/assets/fontes/' + f)}" as="font" type="font/woff2" crossorigin>`).join('\n')}
<link rel="stylesheet" href="${asset('/assets/fontes/fontes.css')}${q}">
<link rel="stylesheet" href="${asset('/assets/css/comum.css')}${q}">
<link rel="stylesheet" href="${asset(`/assets/css/${CFG.variante}.css`)}${q}">
<script src="${asset('/assets/js/site.js')}${q}" defer></script>
${ld}
</head>
<body class="pg-${esc(pg.id)}${pg.classe ? ' ' + pg.classe : ''}" data-pagina="${esc(pg.id)}">
<a class="saltar" href="#conteudo">Saltar para o conteúdo</a>
${v.cabecalho(pg)}
<main id="conteudo">
${pg.corpo}
</main>
${v.rodape(pg)}
${propostas(pg.caminho)}
</body>
</html>
`;
}

/** Os dados estruturados da página inicial (o negócio e o site). */
export function ldInicio() {
  return [
    { '@context': 'https://schema.org', '@type': 'WebSite', name: MARCA.nome, url: absoluto('/') },
    {
      '@context': 'https://schema.org', '@type': 'HomeAndConstructionBusiness', name: MARCA.nome, legalName: MARCA.empresa.nome,
      url: absoluto('/'), logo: absolutoAsset('/assets/marca/icone-512.png'), image: absolutoAsset('/assets/marca/partilha-a.jpg'),
      telephone: MARCA.telefone.replace(/\s+/g, ''), vatID: `PT${MARCA.empresa.nif}`, slogan: MARCA.lema,
      areaServed: ['Lisboa', 'Margem Sul', 'Portugal', 'Angola'],
      address: { '@type': 'PostalAddress', streetAddress: 'Rua Dr. João Santos, n.º 6/6A, Loja 3', postalCode: '2675-556', addressLocality: 'Odivelas', addressCountry: 'PT' },
      sameAs: [instagramUrl(), facebookUrl()],
    },
  ];
}

/** As migalhas para os dados estruturados das páginas de dentro. */
export const ldMigalhas = (titulo, caminho) => [{
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Início', item: absoluto('/') },
    { '@type': 'ListItem', position: 2, name: titulo, item: absoluto(caminho) },
  ],
}];

export { telUrl };
