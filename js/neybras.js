/* Neybras — interactions (vanilla, sans dépendance) */
/* Bouton principal : lien de réservation s'il est renseigné (sinon WhatsApp, déjà dans la page) ;
   barre fixe sur mobile. */
(function () {
  'use strict';
  var url = (window.NEYBRAS_CONFIG && window.NEYBRAS_CONFIG.booking && window.NEYBRAS_CONFIG.booking.url) || '';
  var wa = document.querySelector('.wa-float');
  if (wa && !document.querySelector('form[data-brief], form[data-rdv]')) {
    var bar = document.createElement('div');
    bar.className = 'barre-mobile';
    var a = document.createElement('a');
    a.className = 'btn btn--bordeaux'; a.textContent = 'Réserver 30 min';
    a.href = wa.href; a.target = '_blank'; a.rel = 'noopener';
    a.setAttribute('data-booking', ''); a.setAttribute('data-cta', 'barre-reserver');
    var w = document.createElement('a');
    w.className = 'barre-mobile__wa'; w.href = wa.href; w.target = '_blank'; w.rel = 'noopener';
    w.setAttribute('aria-label', 'Échanger 30 minutes sur WhatsApp'); w.setAttribute('data-cta', 'barre-whatsapp');
    w.innerHTML = wa.innerHTML;
    bar.appendChild(a); bar.appendChild(w);
    document.body.appendChild(bar);
    document.body.classList.add('a-barre');
  }
  if (/^https:\/\//.test(url)) {
    /* Page du site : chemin relatif (aperçus et local compris), dans le même onglet. */
    var site = ((window.NEYBRAS_CONFIG && window.NEYBRAS_CONFIG.site) || '') + '/';
    var interne = url.indexOf(site) === 0;
    var cible = interne ? url.slice(site.length - 1) : url;
    document.querySelectorAll('[data-booking]').forEach(function (el) {
      el.setAttribute('href', cible); el.setAttribute('data-reservation', '');
      if (interne) { el.removeAttribute('target'); el.removeAttribute('rel'); }
    });
  }
  /* Demande de rendez-vous : pas de créneau dans le passé */
  var aujourdhui = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  document.querySelectorAll('form[data-rdv] input[type="date"]').forEach(function (el) { el.min = aujourdhui; });
})();

(function () {
  'use strict';

  /* Brief : préremplissage de l'offre et du type de demande depuis l'URL */
  var form = document.querySelector('form[data-brief]');
  if (form) {
    var qs = new URLSearchParams(window.location.search);
    var offre = qs.get('offre'), demande = qs.get('demande');
    var sel = form.querySelector('[name="offre"]');
    if (sel && offre) {
      Array.prototype.forEach.call(sel.options, function (op) {
        if (op.getAttribute('data-key') === offre) { sel.value = op.value; }
      });
    }
    var typ = form.querySelector('[name="type_de_demande"]');
    if (typ && demande === 'devis') { typ.value = 'Demande de devis'; }
    var kind = document.querySelector('[data-form-kind]');
    if (kind && typ) {
      var showKind = function () { kind.textContent = typ.value; };
      typ.addEventListener('change', showKind);
      showKind();
    }
  }
  /* (le rendu des prix est dans js/prices.js) */

  /* Année du footer */
  var y = document.getElementById('year');
  if (y) { y.textContent = new Date().getFullYear(); }

  /* Header : état « scrolled » */
  var header = document.querySelector('.site-header');
  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Menu mobile */
  var burger = document.querySelector('.burger');
  var menu = document.getElementById('navMenu');
  function closeMenu() {
    if (!menu) return;
    menu.classList.remove('is-open');
    if (burger) { burger.setAttribute('aria-expanded', 'false'); }
  }
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var open = menu.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeMenu(); }
    });
  }

  /* Reveals au scroll — désactivés si l'utilisateur préfère moins d'animations */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px 0px 0px', threshold: 0.01 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* Mesure : chaque élément [data-cta] envoie un événement GA4 (si gtag présent) */
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-cta]');
    if (!el || typeof window.gtag !== 'function') { return; }
    var href = el.getAttribute('href') || '';
    window.gtag('event', 'cta_click', { cta_id: el.getAttribute('data-cta'), link_url: href });
    if (el.hasAttribute('data-booking')) { window.gtag('event', 'cta_principal'); }
    if (el.hasAttribute('data-reservation')) { window.gtag('event', 'reservation_clic'); }
    if (href.indexOf('wa.me') !== -1) { window.gtag('event', 'whatsapp_clic'); }
  });

  /* Brief : le champ unique « WhatsApp ou e-mail » alimente l'adresse de réponse */
  if (form) {
    form.addEventListener('submit', function () {
      var contact = form.querySelector('[name="contact"]'), email = form.querySelector('[name="email"]');
      if (contact && email) {
        var v = contact.value.trim();
        email.value = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? v : '';
        email.disabled = !email.value;
      }
      if (typeof window.gtag === 'function') { window.gtag('event', 'brief_envoye'); }
    });
  }
})();

/* Formulaires (brief et rendez-vous) : envoi sans quitter le site, puis /merci.html.
   La redirection « _next » de Formspree est réservée aux offres payantes.
   Sans JavaScript ou sans fetch, l'envoi classique reste en place. */
(function () {
  'use strict';
  if (!window.fetch || !window.FormData) { return; }
  var wa = 'https://wa.me/212695199559?text=Bonjour%20Neybras%2C%20je%20souhaite%20r%C3%A9server%2030%20minutes.';
  document.querySelectorAll('form[data-brief], form[data-rdv]').forEach(function (form) {
    var bouton = form.querySelector('button[type="submit"]');
    if (!bouton) { return; }
    var erreur = document.createElement('p');
    erreur.className = 'form-note-sites'; erreur.setAttribute('role', 'alert'); erreur.hidden = true;
    var lien = document.createElement('a');
    lien.href = wa; lien.target = '_blank'; lien.rel = 'noopener';
    lien.setAttribute('data-cta', 'formulaire-erreur-whatsapp'); lien.textContent = 'WhatsApp';
    erreur.appendChild(document.createTextNode('L’envoi n’a pas abouti. Réessayez ou écrivez-nous sur '));
    erreur.appendChild(lien); erreur.appendChild(document.createTextNode('.'));
    bouton.parentNode.insertBefore(erreur, bouton.nextSibling);

    /* Ajouté après le préremplissage de l'adresse de réponse du brief : FormData la reprend. */
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (bouton.disabled) { return; }
      bouton.disabled = true; erreur.hidden = true;
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) {
          if (!r.ok) { throw new Error(String(r.status)); }
          window.location.assign('/merci.html');
        })
        .catch(function () { bouton.disabled = false; erreur.hidden = false; });
    });
    /* Retour arrière depuis la page de remerciement : le bouton redevient actif. */
    window.addEventListener('pageshow', function () { bouton.disabled = false; });
  });
})();

/* Menu déroulant « Ils nous font confiance » : clic, clavier (Échap) et clic extérieur */
(function () {
  var btn = document.querySelector('.nav__dropbtn');
  var sub = document.getElementById('menuConfiance');
  if (!btn || !sub) { return; }
  function set(open) {
    sub.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  btn.addEventListener('click', function (e) { e.stopPropagation(); set(!sub.classList.contains('is-open')); });
  document.addEventListener('click', function (e) { if (!sub.contains(e.target)) { set(false); } });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && sub.classList.contains('is-open')) { set(false); btn.focus(); }
  });
})();

/* URLs propres : jamais de #ancre visible dans la barre d'adresse */
(function () {
  'use strict';
  /* Anciens liens partagés (neybras.com/#contact, /#offres) -> pages dédiées */
  var legacy = { '#contact': '/contact', '#offres': '/offres' };
  if ((location.pathname === '/' || location.pathname === '/index') && legacy[location.hash]) {
    location.replace(legacy[location.hash] + location.search);
    return;
  }
  /* Liens d'ancre internes : défilement sans écrire le # dans l'URL */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || a.getAttribute('href').length < 2) { return; }
    var target = document.getElementById(a.getAttribute('href').slice(1));
    if (!target) { return; }
    e.preventDefault();
    target.scrollIntoView();
    if (!target.hasAttribute('tabindex')) { target.setAttribute('tabindex', '-1'); }
    target.focus({ preventScroll: true });
    if (location.hash) { history.replaceState(null, '', location.pathname + location.search); }
  });
})();

/* Aperçus de la page Modèles : panneau « aperçu complet » replié par défaut (visible sans JS) */
(function () {
  'use strict';
  document.querySelectorAll('[data-toggle]').forEach(function (btn) {
    var panel = document.getElementById(btn.getAttribute('data-toggle'));
    if (!panel) { return; }
    var closed = btn.textContent, open = btn.getAttribute('data-open-label') || "Réduire l'aperçu";
    panel.hidden = true; btn.setAttribute('aria-expanded', 'false');
    btn.addEventListener('click', function () {
      var show = panel.hidden; panel.hidden = !show;
      btn.setAttribute('aria-expanded', show ? 'true' : 'false');
      btn.textContent = show ? open : closed;
    });
  });
})();

/* Bulle WhatsApp (mobile) : visible après 600 px de défilement, masquée sur le contact et le pied de page */
(function () {
  'use strict';
  var wa = document.querySelector('.wa-float');
  if (!wa) { return; }
  var inFooter = false, ticking = false, seen = {};
  function update() {
    ticking = false;
    wa.classList.toggle('is-visible', window.pageYOffset > 600 && !inFooter);
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
  }, { passive: true });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { seen[e.target.id || 'footer'] = e.isIntersecting; });
      inFooter = !!(seen.contact || seen.footer);
      update();
    });
    document.querySelectorAll('#contact, .site-footer').forEach(function (el) { io.observe(el); });
  }
  update();
})();

/* Offres (mobile) : au-delà de la 3e puce, la liste est repliée derrière « Voir le détail » (tout reste visible sans JS) */
(function () {
  'use strict';
  var mq = window.matchMedia ? window.matchMedia('(max-width: 980px)') : null;
  var lists = document.querySelectorAll('.offer-card__list');
  if (!mq || !lists.length) { return; }
  var KEEP = 3;
  lists.forEach(function (ul, i) {
    if (ul.hasAttribute('data-no-fold') || ul.children.length <= KEEP) { return; }
    if (!ul.id) { ul.id = 'offer-list-' + i; }
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'offer-card__toggle';
    btn.setAttribute('aria-controls', ul.id); btn.hidden = true;
    ul.parentNode.insertBefore(btn, ul.nextSibling);
    function label() {
      var folded = ul.classList.contains('is-folded');
      btn.textContent = folded ? 'Voir le détail' : 'Réduire';
      btn.setAttribute('aria-expanded', folded ? 'false' : 'true');
    }
    btn.addEventListener('click', function () { ul.classList.toggle('is-folded'); label(); });
    function apply() {
      if (mq.matches) { ul.classList.add('is-folded'); btn.hidden = false; }
      else { ul.classList.remove('is-folded'); btn.hidden = true; }
      label();
    }
    apply();
    if (mq.addEventListener) { mq.addEventListener('change', apply); } else if (mq.addListener) { mq.addListener(apply); }
  });
})();

/* /offres : signale que le tableau comparatif est à l'écran (la bulle WhatsApp s'efface sur mobile) */
(function () {
  var t = document.querySelector('.compare-offres--seul');
  if (!t || !('IntersectionObserver' in window)) { return; }
  new IntersectionObserver(function (e) {
    document.body.classList.toggle('tableau-en-vue', e[e.length - 1].isIntersecting);
  }).observe(t);
})();
