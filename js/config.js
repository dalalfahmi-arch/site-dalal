/* Neybras — source unique des offres, prix, modalités et libellés de prix.
   Tout affichage de prix passe par js/prices.js, qui lit cet objet ; les pages
   statiques en reçoivent le même rendu à la génération (contenu de secours).
   Pour changer un tarif : modifier ici, et nulle part ailleurs.
   Montants en nombres ; les chaînes « 8 500 DH » en sont dérivées.
   Jeton des libellés : {total} prix global en DH. */
window.NEYBRAS_CONFIG = {
  brand: 'Neybras',
  site: 'https://neybras.com',

  /* Ordre d'affichage : DH d'abord, puis F CFA (XOF/XAF). */
  currencies: [
    { key: 'mad', label: 'DH TTC',    iso: 'MAD' },
    { key: 'xof', label: 'F CFA TTC', iso: 'XOF' }
  ],

  /* ── Refonte de conversion ──────────────────────────────────────────
     Une valeur vide masque l'élément correspondant sur le site. */

  /* Page de prise de rendez-vous (https://…). Vide : les boutons ouvrent WhatsApp. */
  booking: { url: 'https://neybras.com/rendez-vous.html' },

  /* Forfait annuel nom de domaine + hébergement (déjà publié sur /offres). */
  hebergement: { mad: 1200, xof: 76000 },

  /* Packs : À CONFIRMER PAR LE PROPRIÉTAIRE. Un pack ne s'affiche que si
     confirme vaut true ET que ses deux prix (DH et F CFA) sont renseignés. */
  packs: [
    { nom: 'Pack Cabinet prêt à publier', contenu: 'Site Vitrine, deuxième langue, nom de domaine et hébergement la première année.',
      mad: 14500, xof: null, confirme: false },
    { nom: 'Pack Je m’installe', contenu: 'Site Essentiel, nom de domaine et hébergement la première année, aide à la présentation du cabinet.',
      mad: null, xof: null, confirme: false }
  ],

  /* Photographe partenaire : affiché seulement si confirme vaut true. */
  photographe: { confirme: false, texte: '' },

  /* « Votre interlocutrice » : masqué tant que photo est vide ou confirme différent de true.
     photo : chemin d’un portrait professionnel, ex. 'images/interlocutrice.jpg'. */
  quiRepond: { confirme: false, photo: '', alt: 'Votre interlocutrice chez Neybras', titre: 'Votre interlocutrice',
    texte: 'La directrice de la publication de Neybras Magazine vous reçoit pour l’entretien de 30 minutes et suit votre projet jusqu’à la mise en ligne.' },

  /* Preuves liées à Neybras Magazine. Vide : rien ne s’affiche.
     numerosUrl : page des numéros parus (https://…). contributeurs : nombre publié depuis le premier numéro. */
  magazine: { numerosUrl: '', contributeurs: null },

  /* Programme cabinets pilotes. DÉSACTIVÉ tant que le propriétaire n'a pas confirmé la phrase.
     Pour l'afficher : actif: true, et phrase = l'une des deux, selon le cas réel :
     - aucun client référencé : 'Neybras cherche ses premiers cabinets partenaires.'
     - déjà des clients : 'Nous ouvrons quelques places pour de nouveaux cabinets partenaires.' */
  pilote: { actif: false, phrase: 'Neybras cherche ses premiers cabinets partenaires.', avantage: '', places: null },

  offers: {
    /* ── Sites web — prix fixes, sans « à partir de » ── */
    essentiel: {
      name: 'Site Essentiel',
      price: { mad: 7000, xof: 450000 },
      /* Français et anglais inclus ; option : version arabe (rtl). */
      multilingue: { rtl: { mad: 2000, xof: 130000 } },
      deliveryLine: 'Livraison : 7 jours ouvrés à compter de la réception de l’acompte et de la remise complète de vos éléments.',
      paymentTitle: 'Paiement en deux fois',
      payments: [
        { label: 'à la commande (acompte)', pct: 50 },
        { label: 'à la livraison', pct: 50 }
      ],
      microcopy: 'Offre Site Essentiel : {total}. Paiement en deux fois : 50 % à la commande et 50 % à la livraison.'
    },
    vitrine: {
      name: 'Site Vitrine',
      price: { mad: 13500, xof: 860000 },
      /* Français et anglais inclus ; option : version arabe (rtl). Le Site Autorité inclut les trois. */
      multilingue: { rtl: { mad: 2500, xof: 160000 } },
      deliveryLine: 'Livraison : 15 jours ouvrés à compter de la réception de l’acompte, de la tenue de l’entretien éditorial et de la remise complète de vos éléments.',
      paymentTitle: 'Paiement en trois fois',
      payments: [
        { label: 'à la commande', pct: 40 },
        { label: 'à la validation de la maquette', pct: 30 },
        { label: 'à la mise en ligne', pct: 30 }
      ],
      microcopy: 'Offre Site Vitrine : {total}. Paiement en trois fois : 40 % à la commande, 30 % à la validation de la maquette, 30 % à la mise en ligne.'
    },
    autorite: {
      name: 'Site Autorité',
      price: { mad: 21500, xof: 1370000 },
      deliveryLine: 'Livraison : 3 à 4 semaines à compter de la réception de l’acompte, de l’entretien éditorial et des éléments complets.',
      paymentTitle: 'Paiement en trois fois',
      payments: [
        { label: 'à la commande', pct: 40 },
        { label: 'à la validation de la maquette', pct: 30 },
        { label: 'à la mise en ligne', pct: 30 }
      ],
      microcopy: 'Offre Site Autorité : {total}. Paiement en trois fois : 40 % à la commande, 30 % à la validation de la maquette, 30 % à la mise en ligne.'
    },
    /* Sérénité Numérique : abonnement en trois formules. La clé « serenite » sert aux
       cartes d'aperçu (prix d'entrée) ; les trois autres alimentent la page dédiée. */
    serenite: {
      name: 'Sérénité Numérique',
      from: true,
      price: { mad: 750, xof: 45000 },
      period: 'par mois',
      microcopy: 'À partir de {total} par mois, sans engagement après la première année.'
    },
    serenite_essentielle: {
      name: 'Sérénité Essentielle',
      price: { mad: 750, xof: 45000 },
      period: 'par mois'
    },
    serenite_autorite: {
      name: 'Sérénité Autorité',
      price: { mad: 1500, xof: 90000 },
      period: 'par mois'
    },
    serenite_visibilite: {
      name: 'Autorité & Visibilité',
      price: { mad: 3500, xof: 210000 },
      period: 'par mois'
    },

    /* ── Conseil éditorial & autorité — offre complémentaire, tarifs « à partir de » ── */
    audit: {
      name: 'Audit stratégique éditorial',
      from: true,
      price: { mad: 7000 }
    },
    structuration: {
      name: 'Structuration éditoriale',
      from: true,
      price: { mad: 18000 }
    },
    accompagnement: {
      name: 'Accompagnement mensuel',
      from: true,
      price: { mad: 5000 },
      period: 'par mois'
    }
  }
};
