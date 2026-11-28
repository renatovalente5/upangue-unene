/* Upangue Unene — o pouco de JavaScript que as três propostas partilham (tudo funciona sem ele, menos o formulário,
   que sem JavaScript abre o WhatsApp com a mensagem geral). */
(function () {
  'use strict';
  var doc = document, html = doc.documentElement;
  var menosMovimento = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || doc).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };

  /* ——— menu do telemóvel ——— */
  var botaoMenu = $('[data-menu-botao]'), menu = $('[data-menu]');
  function fecharMenu(devolverFoco) {
    if (!menu || menu.hidden) return;
    menu.hidden = true; botaoMenu.setAttribute('aria-expanded', 'false'); html.classList.remove('menu-aberto');
    if (devolverFoco) botaoMenu.focus();
  }
  if (botaoMenu && menu) {
    botaoMenu.addEventListener('click', function () {
      if (menu.hidden) {
        menu.hidden = false; botaoMenu.setAttribute('aria-expanded', 'true'); html.classList.add('menu-aberto');
        var primeiro = $('a, button', menu); if (primeiro) primeiro.focus();
      } else fecharMenu(true);
    });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') fecharMenu(true); });
    $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { fecharMenu(false); }); });
    $$('[data-menu-fechar]').forEach(function (b) { b.addEventListener('click', function () { fecharMenu(true); }); });
    window.addEventListener('resize', function () { if (window.innerWidth >= 1000) fecharMenu(false); });
  }

  /* ——— cabeçalho: muda quando se desce ——— */
  var cab = $('[data-cabecalho]');
  function estadoCabecalho() { if (cab) cab.classList.toggle('rolado', window.scrollY > 8); }

  /* ——— filas que deslizam (setas no computador; o dedo no telemóvel) ——— */
  $$('[data-fila]').forEach(function (fila) {
    var lista = $('[data-fila-lista]', fila), ant = $('[data-fila-ant]', fila), seg = $('[data-fila-seg]', fila);
    if (!lista) return;
    function passo() {
      // avança os cartões que cabem inteiros à vista (pelo menos um)
      var li = lista.querySelector('li'); if (!li) return lista.clientWidth * 0.85;
      var gap = parseFloat(getComputedStyle(lista).columnGap) || 0, w = li.getBoundingClientRect().width + gap;
      return Math.max(1, Math.floor((lista.clientWidth + gap) / w)) * w;
    }
    function atualizar() {
      var max = lista.scrollWidth - lista.clientWidth - 2;
      fila.classList.toggle('fila--sem-setas', max <= 0);
      if (ant) ant.disabled = lista.scrollLeft <= 2;
      if (seg) seg.disabled = lista.scrollLeft >= max;
    }
    if (ant) ant.addEventListener('click', function () { lista.scrollBy({ left: -passo(), behavior: menosMovimento ? 'auto' : 'smooth' }); });
    if (seg) seg.addEventListener('click', function () { lista.scrollBy({ left: passo(), behavior: menosMovimento ? 'auto' : 'smooth' }); });
    lista.addEventListener('scroll', atualizar, { passive: true });
    window.addEventListener('resize', atualizar);
    atualizar();
  });

  /* ——— filtros das obras (mudam só a lista, a página fica onde está) ——— */
  var listaObras = $('[data-obras]');
  if (listaObras) {
    var botoes = $$('[data-filtro]'), vazio = $('[data-obras-vazio]');
    botoes.forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.getAttribute('data-filtro'), n = 0;
        botoes.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        $$('li[data-tags]', listaObras).forEach(function (li) {
          var mostra = !f || (' ' + li.getAttribute('data-tags') + ' ').indexOf(' ' + f + ' ') >= 0;
          li.hidden = !mostra; if (mostra) n++;
        });
        if (vazio) vazio.hidden = n > 0;
      });
    });
  }

  /* ——— vídeos: correm só à vista, e nunca com «menos movimento» ——— */
  var videos = $$('video[data-video]');
  function tocar(v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  if (!menosMovimento && 'IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        var v = en.target;
        if (en.isIntersecting && en.intersectionRatio >= 0.25) { if (v.preload !== 'auto') v.preload = 'auto'; tocar(v); }
        else v.pause();
      });
    }, { threshold: [0, 0.25, 0.6] });
    videos.forEach(function (v) { obs.observe(v); });
  }

  /* ——— a janela de cada obra ——— */
  var janela = $('[data-janela]'), corpo = $('[data-janela-corpo]'), origem = null;
  function abrirObra(id, botao) {
    var t = doc.getElementById('obra-' + id);
    if (!janela || !t || !janela.showModal) return false;
    corpo.innerHTML = ''; corpo.appendChild(t.content.cloneNode(true));
    var tit = corpo.querySelector('[id$="-titulo"]'); if (tit) janela.setAttribute('aria-labelledby', tit.id);
    origem = botao || null;
    janela.showModal(); html.classList.add('janela-aberta');
    corpo.scrollTop = 0;
    $$('video[data-video]', corpo).forEach(function (v) { v.preload = 'auto'; if (!menosMovimento) tocar(v); else v.controls = true; });
    if (history.replaceState) history.replaceState(null, '', '#obra=' + id);
    return true;
  }
  if (janela) {
    janela.addEventListener('close', function () {
      html.classList.remove('janela-aberta');
      $$('video', corpo).forEach(function (v) { v.pause(); });
      if (history.replaceState) history.replaceState(null, '', location.pathname + location.search);
      if (origem) origem.focus();
    });
    janela.addEventListener('click', function (e) { if (e.target === janela) janela.close(); });
    $$('[data-fechar]', janela).forEach(function (b) { b.addEventListener('click', function () { janela.close(); }); });
    $$('[data-abrir-obra]').forEach(function (b) {
      b.addEventListener('click', function () { abrirObra(b.getAttribute('data-abrir-obra'), b); });
    });
    var m = /^#obra=([\w-]+)$/.exec(location.hash);
    if (m) { var b0 = $('[data-abrir-obra="' + m[1] + '"]'); if (b0) b0.scrollIntoView({ block: 'center' }); abrirObra(m[1], b0); }
  }

  /* ——— o pedido de orçamento: escreve a mensagem e abre o WhatsApp (nada fica guardado no site) ——— */
  var form = $('[data-orcamento]');
  if (form) {
    var numero = (form.getAttribute('action').match(/wa\.me\/(\d+)/) || [])[1];
    var m2 = /^#servico=([\w-]+)$/.exec(location.hash);
    if (m2) {
      var c = form.querySelector('input[name="servico"][value="' + m2[1] + '"]');
      if (c) { c.checked = true; setTimeout(function () { form.scrollIntoView({ block: 'start' }); }, 0); }
    }
    var aviso = doc.createElement('p'); aviso.className = 'orcamento__aviso'; aviso.setAttribute('role', 'alert'); aviso.hidden = true;
    form.querySelector('.orcamento__fim, [class$="__fim"]') ? form.querySelector('[class$="__fim"]').prepend(aviso) : form.appendChild(aviso);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var servs = $$('input[name="servico"]:checked', form).map(function (i) { return i.getAttribute('data-nome'); });
      var local = form.local.value.trim(), nome = form.nome.value.trim(), desc = form.descricao.value.trim();
      if (!servs.length && !desc) {
        aviso.textContent = 'Escolha pelo menos um serviço ou conte-nos o que precisa.'; aviso.hidden = false;
        var p = form.querySelector('input[name="servico"]'); if (p) p.focus(); return;
      }
      aviso.hidden = true;
      var linhas = ['Olá! Gostava de pedir um orçamento.'];
      if (servs.length) linhas.push('• Trabalho: ' + servs.join(', '));
      if (local) linhas.push('• Local: ' + local);
      if (desc) linhas.push('• ' + desc);
      if (nome) linhas.push('O meu nome é ' + nome + '.');
      var destino = 'https://wa.me/' + numero + '?text=' + encodeURIComponent(linhas.join('\n'));
      var w = window.open(destino, '_blank', 'noopener');
      if (!w) location.href = destino;
    });
  }

  /* ——— fixos em baixo (barrinha das propostas, botão do WhatsApp): saem quando a última linha do rodapé lhes chega ——— */
  var fixos = $$('[data-fixo]'), fim = $('[data-rodape-fim]');
  function aoRolar() {
    estadoCabecalho();
    if (!fim || !fixos.length) return;
    var r = fim.getBoundingClientRect();
    fixos.forEach(function (f) {
      var estilo = getComputedStyle(f), baixo = parseFloat(estilo.bottom) || 0;
      var topoDescanso = window.innerHeight - f.offsetHeight - baixo; // a posição de descanso, não a do deslize
      var fr = f.getBoundingClientRect();
      var tapa = r.top < topoDescanso + f.offsetHeight && r.bottom > topoDescanso && r.left < fr.right && r.right > fr.left;
      f.classList.toggle('no-fim', tapa);
    });
  }
  window.addEventListener('scroll', aoRolar, { passive: true });
  window.addEventListener('resize', aoRolar);
  if ('ResizeObserver' in window) new ResizeObserver(aoRolar).observe(doc.body);
  aoRolar();
})();
