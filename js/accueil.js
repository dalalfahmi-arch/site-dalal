/* Calculateur « Mon budget réel » (page /offres), alimenté par js/config.js */
(function () {
  'use strict';
  var CFG = window.NEYBRAS_CONFIG;
  var form = document.querySelector('[data-calc]');
  if (!CFG || !form) { return; }
  var $ = function (s) { return form.querySelector(s); };
  function track(nom) { if (typeof window.gtag === 'function') { window.gtag('event', nom); } }
  function fmt(n, cur) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202F') + (cur === 'xof' ? '\u00A0F\u00A0CFA TTC' : '\u00A0DH TTC'); }
  function el(tag, txt) { var e = document.createElement(tag); e.textContent = txt || ''; return e; }

  var ouvert = false;
  function calcul() {
    var o = CFG.offers[form.elements.offre.value], cur = form.elements.devise.value;
    var total = o.price[cur], lignes = [[o.name, fmt(total, cur)], ['Langues', form.elements.offre.value === 'autorite' ? 'français, anglais, arabe' : 'français'], ['Rédaction en français', 'comprise'], ['Nom de domaine et hébergement (1 an)', 'compris']];
    var ul = $('[data-calc-lignes]');
    ul.textContent = '';
    lignes.forEach(function (l) { var li = el('li'); li.appendChild(el('span', l[0])); li.appendChild(el('span', l[1])); ul.appendChild(li); });
    $('[data-calc-total]').textContent = fmt(total, cur);
    $('[data-calc-suite]').textContent = fmt(CFG.renouvellement[cur], cur);
  }
  form.addEventListener('change', function () {
    if (!ouvert) { ouvert = true; track('calculateur_ouvert'); }
    calcul();
  });
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  form.hidden = false;
  calcul();
})();
