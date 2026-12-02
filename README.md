# neybras.com

Site statique (HTML, CSS, JavaScript), sans build. Déployé par Vercel depuis `main`.

## Prise de rendez-vous (« BOOKING_URL »)

Le site n'a pas de variables d'environnement : la valeur se trouve dans `js/config.js`.

```js
booking: { url: '' },
```

- **Vide** : tous les boutons « Réserver 30 minutes » ouvrent WhatsApp.
- **Renseignée** : ils ouvrent la page de réservation. L'adresse doit commencer par `https://`.

Pour la renseigner :
1. Créer chez Cal.com ou Calendly un type d'événement de 30 minutes.
2. Copier le lien public de cet événement.
3. Le coller entre les guillemets de `booking.url`.
4. Ouvrir le site et vérifier le bouton sur ordinateur et sur téléphone.

Avant activation : mentionner le service choisi dans la politique de confidentialité.

## Autres réglages (`js/config.js`)

Prix, packs, photographe, « Votre interlocutrice », liens de Neybras Magazine et programme pilote. Une valeur vide ou désactivée masque l'élément.
Les témoignages sont dans `js/temoignages.js` et ne s'affichent qu'avec `autorisation: true`.

Certains montants sont aussi écrits en dur dans le HTML (totaux de l'accueil) : les changer en même temps.
