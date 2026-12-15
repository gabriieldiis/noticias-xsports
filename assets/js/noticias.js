/* XSports — Notícias
   1) Troca de layout da listagem (Bento / Grade) — só para aprovação, remover depois
   2) Botões de compartilhar da matéria */
(function () {
  'use strict';

  /* ---------- 1. Proposta de layout ---------- */
  var grid = document.querySelector('[data-news-grid]');
  var toggles = document.querySelectorAll('[data-layout-toggle]');

  function setLayout(layout) {
    if (!grid) return;
    grid.classList.remove('news-grid--bento', 'news-grid--uniform');
    grid.classList.add('news-grid--' + layout);
    toggles.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.dataset.layoutToggle === layout));
    });
    var more = document.querySelector('[data-more-wrap]');
    if (more) more.classList.toggle('text-center', layout === 'bento');
  }

  if (grid && toggles.length) {
    var params = new URLSearchParams(location.search);
    setLayout(params.get('layout') === 'grade' ? 'uniform' : 'bento');
    toggles.forEach(function (btn) {
      btn.addEventListener('click', function () { setLayout(btn.dataset.layoutToggle); });
    });
  }

  /* ---------- 2. Compartilhar ---------- */
  var share = document.querySelector('[data-share]');
  if (!share) return;

  var url = location.href.split('#')[0];
  var title = document.querySelector('h1') ? document.querySelector('h1').textContent.trim() : document.title;

  var x = share.querySelector('.is-x');
  var fb = share.querySelector('.is-facebook');
  if (x) x.href = 'https://twitter.com/intent/tweet?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(title);
  if (fb) fb.href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url);

  function toast(msg) {
    var el = document.createElement('div');
    el.className = 'xs-toast';
    el.setAttribute('role', 'status');
    el.textContent = msg;
    document.body.appendChild(el);
    requestAnimationFrame(function () { el.classList.add('is-visible'); });
    setTimeout(function () {
      el.classList.remove('is-visible');
      setTimeout(function () { el.remove(); }, 250);
    }, 2200);
  }

  function copyLink() {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(function () { toast('Link copiado!'); });
    } else {
      window.prompt('Copie o link da matéria:', url);
    }
  }

  /* Instagram não tem link de compartilhamento na web:
     no celular abre a folha nativa (dá pra mandar pro Instagram), no desktop copia o link. */
  var ig = share.querySelector('.is-instagram');
  if (ig) {
    ig.addEventListener('click', function () {
      if (navigator.share) {
        navigator.share({ title: title, url: url }).catch(function () {});
      } else {
        copyLink();
      }
    });
  }
})();
