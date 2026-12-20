# neybras.com

Site statique (HTML, CSS, JavaScript), sans build. Déployé par Vercel depuis `main`.

## Prise de rendez-vous (« BOOKING_URL »)

Le site n'a pas de variables d'environnement : la valeur se trouve dans `js/config.js`.

```js
booking: { url: '' },
```

- **Valeur actuelle** : `https://neybras.com/rendez-vous.html`, le formulaire de demande de rendez-vous du site (envoi par Formspree). Une adresse du site s’ouvre dans le même onglet.
- **Vide** : les boutons « Réserver 30 minutes » ouvrent WhatsApp.
- **Autre service** : l’adresse doit commencer par `https://` et le service doit être mentionné dans la politique de confidentialité.

## Autres réglages (`js/config.js`)

Prix, packs, photographe, « Votre interlocutrice », liens de Neybras Magazine et programme pilote. Une valeur vide ou désactivée masque l'élément.
Les témoignages sont dans `js/temoignages.js` et ne s'affichent qu'avec `autorisation: true`.

Certains montants sont aussi écrits en dur dans le HTML (totaux de l'accueil) : les changer en même temps.
