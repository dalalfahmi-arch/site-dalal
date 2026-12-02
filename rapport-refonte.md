# Refonte de conversion neybras.com : rapport (2 décembre 2026, troisième passage)

## État, à lire d'abord
- **La refonte est déjà en ligne** : PR 17 fusionnée le 2 décembre, à votre demande (« publie le site »).
- Ce troisième passage ajoute des corrections sur `feat/refonte-conversion`, dans une **PR en brouillon**. Elles ne sont **pas** en ligne.
- **Attention :** cette PR désactive le programme pilote, comme demandé dans le dernier cahier. Il est aujourd'hui affiché en ligne, après votre réponse « Pas encore de clients ». La fusionner le fera disparaître. Pour le garder : `actif: true` dans `js/config.js`.

## 1. Lighthouse mobile
### En ligne, même outil que la référence (PageSpeed Insights, état publié par la PR 17)
| Page | Version | Performance | Accessibilité | Bonnes pratiques | SEO |
|---|---|---|---|---|---|
| Accueil | avant refonte | 98 | 96 | 100 | 100 |
| Accueil | en ligne | 100 | 100 | 100 | 100 |
| Offres | en ligne | 92 | 100 | 100 | 100 |
| Site Vitrine | en ligne | 100 | 100 | 100 | 100 |

Aucune mesure PageSpeed « avant » n'existe pour Offres et Site Vitrine.

### En local (état de la PR en brouillon)
| Page | Version | Performance | Accessibilité | Bonnes pratiques | SEO |
|---|---|---|---|---|---|
| Accueil | avant | 92 | 96 | 100 | 100 |
| Accueil | après | 95 | 100 | 100 | 100 |
| Offres | avant | 87 | 95 | 100 | 100 |
| Offres | après | 91 | 100 | 100 | 100 |
| Site Vitrine | avant | 95 | 100 | 100 | 100 |
| Site Vitrine | après | 99 | 100 | 100 | 100 |

**La performance locale est instable.** Le même code d'avant refonte a donné sur l'accueil 100, 98 puis 92 selon le moment.
Un passage de l'état final a donné 93 (TBT 410 ms) ; le tableau compare des mesures faites l'une après l'autre. Aucune régression n'est établie, aucune performance n'a donc été corrigée.

**Méthode** : Lighthouse 13.6.0 (module Node), Chrome sans interface, profil mobile par défaut avec ralentissement simulé, médiane de 3 passages.
PC Intel i7-1185G7, 8 cœurs, 16 Go, Windows 11. Pas de build (site statique) : serveur local avec compression Brotli. « Avant » = commit 2008445.
PageSpeed Insights : serveurs de Google, un seul passage par page.

## 2. Formulaire
Essais automatisés à 375 px. **Les envois ont été interceptés dans le navigateur : rien n'est parti.**

| Contrôle | Résultat |
|---|---|
| Envoi vide | bloqué |
| Champs obligatoires | nom, cabinet, ville, offre, WhatsApp ou e-mail, consentement |
| Libellé sur chaque champ | oui |
| Offre préremplie depuis `?offre=vitrine` | oui |
| Envoi sans la case de consentement (loi 09-08) | bloqué |
| Piège anti-spam `_gotcha` | hors écran, envoyé vide |
| Contact = e-mail | recopié dans `email` (adresse de réponse) |
| Contact = numéro | `email` non envoyé, le numéro est dans `contact` |
| Page de confirmation | texte correct (ouverte directement) |
| Version arabe / RTL | **sans objet : le site n'a aucune version arabe ni anglaise** |

**Destination** : `POST https://formspree.io/f/mgoppdpg`. L'adresse qui reçoit le message est réglée dans le compte Formspree : **elle n'apparaît pas dans le code et je ne l'ai pas vérifiée**.

**À faire de votre côté**
1. Dans Formspree, formulaire `mgoppdpg` : vérifier l'adresse destinataire.
2. Sur l'aperçu, envoyer une demande « ESSAI » avec votre e-mail, puis une avec un numéro seul.
3. Vérifier la réception (et les indésirables), le champ « répondre à », puis la redirection. `_next` pointe vers `https://neybras.com/merci`, donc vers la production même depuis l'aperçu. La redirection personnalisée peut dépendre de la formule Formspree.
4. Vérifier que le filtrage anti-spam de Formspree est actif.

## WhatsApp
- Numéro : +212 695 199 559. Message : « Bonjour Neybras, je souhaite réserver 30 minutes. »
- Un seul message prérempli sur tout le site ; le lien du pied de page ouvre la conversation sans message.
- `wa.me` répond 302 vers `api.whatsapp.com` avec le bon numéro et le bon texte, avec un identifiant d'iPhone.
- **Non vérifié** : ouverture réelle de l'application sur un téléphone.

## 3. Sérénité Numérique
Une ligne visible sous le tableau de l'accueil : 750 DH TTC (45 000 F CFA TTC) par mois, puis les trois formules à 750, 1 500 et 3 500 DH TTC, avec lien.

## 4. Pages intérieures modifiées
Sites web pour avocats, Site Essentiel, Site Vitrine, Site Autorité, Sérénité Numérique, FAQ, Offres, Contact, Aperçus, Mentions légales et Politique de confidentialité (soulignement des liens).
- Aucun des termes listés ne reste dans le texte visible de ces pages. **Les CGV les gardent** : texte juridique non réécrit.
- « Forfait clé en main » reste, c'est le terme des CGV.
- FAQ : toutes les questions conservées, réponses techniques reformulées.
- Offres : bouton de réservation et lien vers le calculateur ajoutés ; Site Essentiel ajouté à la description.
- « La plus choisie » : absente du site.
- Site Autorité : « Lancer mon projet », plus de « Demander une proposition ».
- Aucune URL renommée.

## 5. Éléments à valider
- **Programme pilote** : désactivé par défaut dans cette PR (voir « État »).
- **Étiquettes « fictif »** : visibles à l'écran sur les 3 aperçus de l'accueil et les 3 de la page Aperçus, à 375 et 1440 px. En arabe : sans objet.
- **Blocs masqués** : packs, « Qui vous répond », photographe, témoignages, modalités pilotes : tous invisibles sur l'accueil.

## 6. Réservation
`booking.url` (le « BOOKING_URL » du cahier) est lu depuis `js/config.js`. Vide : WhatsApp. Essai avec une adresse fictive : tous les boutons des cinq pages contrôlées la suivent. Mode d'emploi dans `README.md`.

## 7. Mesure d'audience
Aucun traceur tiers installé : GA4 (`G-NH86P6F1DQ`) était déjà là, aucun nouveau domaine appelé.

| Événement GA4 | Quand |
|---|---|
| `cta_click` (`cta_id`, `link_url`) | clic sur un élément `data-cta` (existait déjà) |
| `cta_principal` | clic sur un bouton de réservation |
| `reservation_clic` | même clic, si `booking.url` est renseigné |
| `whatsapp_clic` | clic sur un lien `wa.me` |
| `calculateur_ouvert` | première modification du calculateur |
| `brief_envoye` | envoi du formulaire |

Attributs ajoutés : `data-booking`, `data-reservation`, `data-calc`, `data-packs`, `data-qui`, `data-photographe`, `data-temoignages`, `data-preuves-clients`, `data-pilote`, et de nouvelles valeurs de `data-cta`.
Un clic sur « Réserver » sans lien de réservation déclenche trois événements : ne pas les additionner.

## 8. Accessibilité et référencement
- Lighthouse sur 15 pages : accessibilité 100 partout, sauf les deux pages juridiques (95, liens non soulignés), corrigées ensuite et vérifiées par style calculé, sans nouveau passage Lighthouse.
- SEO 100, sauf Mentions légales et Merci (69 : non indexables).
- Clavier (accueil, brief, offres) : indicateur de focus et élément visible à chaque arrêt contrôlé.
- Aucune image sans attribut `alt`.
- FAQ des données structurées identique au texte visible.
- RTL : sans objet, aucune page en arabe.

## Grille de conversion de cette PR : 9/10 (auto-évaluation)
| # | Critère | Note | Justification |
|---|---|---|---|
| 1 | Hero : quoi, pour qui, combien de temps | 1 | Les trois y sont ; délai du Vitrine avec conditions. Sous-titre long. |
| 2 | Un seul bouton principal | 1 | Réservation seule en bouton plein ; trois longueurs de libellé. |
| 3 | Aucun terme technique non expliqué sur l'accueil | 1 | Relecture de ma part, sans test auprès d'un avocat. |
| 4 | Coût de la première année visible | 1 | Trois totaux sans clic. |
| 5 | Textes, photos, domaine et hébergement | 1 | Quatre étapes, encart photos, calculateur. |
| 6 | Trois aperçus étiquetés | 1 | Vérifiés à l'écran ; vignettes simplifiées. |
| 7 | Preuve réelle | 1 | Magazine, cadre déontologique, engagements. |
| 8 | Témoignages ou programme pilote | **0** | Aucun témoignage ; pilote désactivé. Passe à 1 si vous l'activez. |
| 9 | Contact humain ou section masquée | 1 | Masquée ; personne n'est identifiable pour le visiteur. |
| 10 | Mobile et Lighthouse | 1 | Objectifs atteints en ligne ; en local la performance varie. |

## Données à me fournir
| Donnée | Fichier de config | Effet sur la page |
|---|---|---|
| Confirmation du programme pilote | `js/config.js` > `pilote.actif` | Affiche le bloc |
| Avantage et nombre de places | `js/config.js` > `pilote` | Complète le bloc |
| Lien de réservation | `js/config.js` > `booking.url` | Les boutons quittent WhatsApp |
| Prix F CFA et confirmation du pack à 14 500 DH | `js/config.js` > `packs` | Affiche le pack |
| Prix et contenu du pack « Je m'installe » | `js/config.js` > `packs` | Affiche le pack |
| Photographe partenaire | `js/config.js` > `photographe` | Mention sous « Vos photos » |
| Nom, fonction, présentation, photo | `js/config.js` > `quiRepond` | Affiche « Qui vous répond » |
| Témoignages avec autorisation écrite | `js/temoignages.js` | Remplace le bloc pilote |

## Points juridiques et déontologiques à faire valider
(La refonte étant en ligne, ces points concernent déjà le site publié.)
- Engagements de l'accueil face aux CGV (articles 6 et 8).
- « Neybras cherche ses premiers cabinets partenaires » au regard des règles sur la sollicitation.
- « Recommandé pour la plupart des cabinets établis : le Site Vitrine » : aucune donnée, c'est un conseil.
- Titre « dans le respect des usages de votre Barreau ».
- Rythme « chaque semaine » de Neybras Magazine et moyens de paiement cités.
- GA4 sans bandeau de consentement (loi 09-08).
- Délai de réponse : « 24 h » et « 24 heures ouvrées » coexistent.

## Ce que je n'ai pas pu vérifier
- La réception réelle d'un message et l'adresse destinataire Formspree.
- La redirection après envoi et le filtrage anti-spam côté Formspree.
- Le formulaire en arabe : il n'existe pas.
- L'ouverture de WhatsApp sur un vrai téléphone, et tout essai sur appareil réel ou Safari.
- La réception des événements dans GA4.
- Les performances en ligne des corrections de cette PR.
- L'affichage des packs, du photographe et de « Qui vous répond » une fois activés.
- Un lecteur d'écran, et le contraste au-delà de ce que Lighthouse contrôle.
- La compréhension par un avocat non technique.
- La longueur moyenne des phrases et des paragraphes.
