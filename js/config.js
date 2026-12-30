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

  /* Nom de domaine et hébergement : inclus la première année dans chaque pack,
     puis facturés ce montant par an (offert aux abonnés Sérénité Numérique). */
  renouvellement: { mad: 1500, xof: 95000 },

  offers: {
    /* ── Packs — prix fixes, tout compris la première année ── */
    essentiel: {
      name: 'Pack Cabinet Digital',
      price: { mad: 6500, xof: 420000 },
      deliveryLine: 'Livraison : 10 jours ouvrés à compter de la validation des textes par le cabinet.',
      paymentTitle: 'Paiement en deux fois',
      payments: [
        { label: 'à la commande (acompte)', pct: 50 },
        { label: 'à la livraison', pct: 50 }
      ],
      microcopy: 'Pack Cabinet Digital : {total}. Paiement en deux fois : 50 % à la commande et 50 % à la livraison.'
    },
    vitrine: {
      name: 'Pack Cabinet Référence',
      price: { mad: 11500, xof: 735000 },
      deliveryLine: 'Livraison : 3 semaines à compter de la validation des textes par le cabinet.',
      paymentTitle: 'Paiement en trois fois',
      payments: [
        { label: 'à la commande', pct: 40 },
        { label: 'à la validation de la maquette', pct: 30 },
        { label: 'à la mise en ligne', pct: 30 }
      ],
      microcopy: 'Pack Cabinet Référence : {total}. Paiement en trois fois : 40 % à la commande, 30 % à la validation de la maquette, 30 % à la mise en ligne.'
    },
    autorite: {
      name: 'Pack Cabinet & Média',
      price: { mad: 18000, xof: 1150000 },
      deliveryLine: 'Livraison : 4 à 5 semaines à compter de la validation des textes par le cabinet.',
      paymentTitle: 'Paiement en trois fois',
      payments: [
        { label: 'à la commande', pct: 40 },
        { label: 'à la validation de la maquette', pct: 30 },
        { label: 'à la mise en ligne', pct: 30 }
      ],
      microcopy: 'Pack Cabinet & Média : {total}. Paiement en trois fois : 40 % à la commande, 30 % à la validation de la maquette, 30 % à la mise en ligne.'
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
