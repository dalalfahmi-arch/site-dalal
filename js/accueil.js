/* Calculateur « Mon budget réel » et blocs pilotés par js/config.js */
(function () {
  'use strict';
  var CFG = window.NEYBRAS_CONFIG;
  if (!CFG) { return; }
  var $ = function (s, r) { return (r || document).querySelector(s); };
  function track(nom) { if (typeof window.gtag === 'function') { window.gtag('event', nom); } }
  function fmt(n, cur) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202F') + (cur === 'xof' ? '\u00A0F CFA TTC' : '\u00A0DH TTC'); }
  function el(tag, txt, cls) { var e = document.createElement(tag); if (txt) { e.textContent = txt; } if (cls) { e.className = cls; } return e; }

  var form = $('[data-calc]');
  if (form) {
    var ouvert = false;
    var INFOS = {
      essentiel: { fournir: 'Vos textes prêts à publier et vos photos.', plus: 'Rédaction, prise de vue et visuels : non compris.' },
      vitrine: { fournir: 'CV, plaquette, notes sur vos domaines, photos, et vos textes traduits pour une deuxième langue.', plus: 'Troisième langue, rédaction complète, traduction juridique, prise de vue : sur devis.' },
      autorite: { fournir: 'CV, plaquette, notes sur vos domaines, photos et vos textes traduits.', plus: 'Troisième langue, rédaction complète, traduction juridique, prise de vue : sur devis.' }
    };
    var calcul = function () {
      var offre = form.elements.offre.value, cur = form.elements.devise.value;
      var langue = form.elements.langue, o = CFG.offers[offre];
      langue.disabled = offre !== 'vitrine';
      if (offre !== 'vitrine') { langue.checked = false; }
      $('[data-calc-langue]', form).textContent = offre === 'autorite' ? 'Deuxième langue : déjà comprise'
        : offre === 'essentiel' ? 'Deuxième langue : non proposée sur le Site Essentiel' : 'Ajouter une deuxième langue';
      var lignes = [[o.name, o.price[cur]]];
      if (langue.checked) { lignes.push(['Deuxième langue', o.multilingue[cur]]); }
      if (form.elements.hebergement.value === 'forfait') { lignes.push(['Nom de domaine et hébergement (1 an)', CFG.hebergement[cur]]); }
      var total = 0, ul = $('[data-calc-lignes]', form);
      ul.textContent = '';
      lignes.forEach(function (l) {
        total += l[1];
        var li = el('li'); li.appendChild(el('span', l[0])); li.appendChild(el('span', fmt(l[1], cur))); ul.appendChild(li);
      });
      $('[data-calc-total]', form).textContent = fmt(total, cur);
      $('[data-calc-fournir]', form).textContent = INFOS[offre].fournir;
      $('[data-calc-plus]', form).textContent = INFOS[offre].plus;
    };
    form.addEventListener('change', function () {
      if (!ouvert) { ouvert = true; track('calculateur_ouvert'); }
      calcul();
    });
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    form.hidden = false;
    calcul();
  }

  var packs = $('[data-packs]');
  if (packs) {
    (CFG.packs || []).forEach(function (p) {
      if (!p.confirme || !p.mad || !p.xof) { return; }
      var a = el('article', '', 'encart');
      a.appendChild(el('h3', p.nom)); a.appendChild(el('p', p.contenu));
      a.appendChild(el('p', fmt(p.mad, 'mad') + ' · ' + fmt(p.xof, 'xof'), 'pack__prix'));
      packs.appendChild(a); packs.hidden = false;
    });
  }

  var photo = $('[data-photographe]');
  if (photo && CFG.photographe && CFG.photographe.confirme && CFG.photographe.texte) {
    photo.textContent = CFG.photographe.texte; photo.hidden = false;
  }

  var qui = $('[data-qui]'), q = CFG.quiRepond;
  if (qui && q && q.confirme === true && q.photo) {
    var img = el('img'); img.src = q.photo; img.alt = q.alt; img.width = 160; img.height = 160; img.loading = 'lazy';
    $('[data-qui-titre]', qui).textContent = q.titre;
    $('[data-qui-contenu]', qui).append(img, el('p', q.texte));
    qui.hidden = false;
  }

  var mag = CFG.magazine || {};
  var numeros = $('[data-numeros]');
  if (numeros && /^https:\/\//.test(mag.numerosUrl || '')) {
    var lien = el('a', 'Lire les numéros parus', 'lien-texte');
    lien.href = mag.numerosUrl; lien.target = '_blank'; lien.rel = 'noopener'; lien.setAttribute('data-cta', 'magazine-numeros');
    numeros.appendChild(lien); numeros.hidden = false;
  }
  var contrib = $('[data-contributeurs]');
  if (contrib && mag.contributeurs > 0) {
    contrib.textContent = mag.contributeurs + ' praticiens et experts publiés depuis le premier numéro'; contrib.hidden = false;
  }

  var section = $('[data-preuves-clients]');
  var bloc = $('[data-pilote]'), p = CFG.pilote;
  var tem = $('[data-temoignages]');
  var liste = (window.NEYBRAS_TEMOIGNAGES || []).filter(function (t) { return t.autorisation === true && t.texte && t.nom; });
  if (tem && liste.length) {
    liste.forEach(function (t) {
      var f = el('figure', '', 'temoignage encart');
      if (t.photo) { var i = el('img'); i.src = t.photo; i.alt = t.nom; i.width = 64; i.height = 64; i.loading = 'lazy'; f.appendChild(i); }
      f.appendChild(el('blockquote', t.texte));
      f.appendChild(el('figcaption', [t.nom, t.fonction, t.cabinet, t.ville, t.date].filter(Boolean).join(' · ')));
      tem.appendChild(f);
    });
    tem.hidden = false; section.hidden = false;
  } else if (bloc && p && p.actif === true && p.phrase) {
    $('[data-pilote-phrase]', bloc).textContent = p.phrase;
    var modalites = $('[data-pilote-modalites]', bloc);
    if (p.avantage || p.places) {
      modalites.textContent = [p.places ? 'Places proposées : ' + p.places + '.' : '', p.avantage].join(' ').trim();
      modalites.hidden = false;
    }
    bloc.hidden = false; section.hidden = false;
  }
})();
