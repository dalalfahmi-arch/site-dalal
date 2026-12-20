# Positionnement de neybras.com : rapport (2 décembre 2026)

Branche `feat/positionnement`, créée depuis `main`. PR en brouillon : rien n'est publié ni fusionné.

## À lire avant de publier
- **Sous-titre du haut de page.** « Nous structurons vos textes avec vous » ne vaut pas pour le Site Essentiel (le tableau le précise). « En quelques semaines » est moins précis que l'ancien délai.
- **« Votre interlocutrice ».** Le bloc ne nomme personne, mais les mentions légales nomment la directrice de la publication : le rapprochement est possible.
- **Objectif d'allègement.** Il est atteint en comptant le texte replié, pas sur le seul texte visible à l'ouverture (voir les chiffres).
- **Programme pilote** désactivé. Sans témoignage, la section disparaît.
- **Faute corrigée.** « Réservez une échange » (description de la page Contact, en ligne depuis la PR 18, introduite par moi) devient « un échange ».

## Textes modifiés (avant / après)
| Où | Avant | Après |
|---|---|---|
| Sous-titre | Pour les avocats, notaires et conseils juridiques au Maroc et en Afrique francophone. Site Vitrine : vos textes structurés avec vous, livré 15 jours ouvrés après acompte, entretien et éléments complets. | Un site sobre et clair pour présenter votre cabinet. Nous structurons vos textes avec vous, et votre site est en ligne en quelques semaines. |
| Conseil d'offre | Recommandé pour la plupart des cabinets établis : le Site Vitrine. | Notre conseil pour un cabinet déjà installé : le Site Vitrine. |
| Titre du budget | Combien ça coûte vraiment la première année | Votre budget de la première année |
| Totaux | Trois encarts | Une ligne au-dessus du calculateur (elle passe à la ligne selon la largeur) |
| Magazine | Chaque semaine, des praticiens du droit et experts financiers y publient leurs analyses. | Dans chaque numéro, des praticiens du droit et des experts financiers y publient leurs analyses. |
| Magazine, 2e paragraphe | Cette pratique quotidienne du texte juridique nourrit directement la conception de votre site : précision du vocabulaire, hiérarchie de l'information et sens de la nuance. | Cette pratique nourrit la conception de votre site. |
| Cadre | « Un cadre clair, écrit à l'avance », « Un cadre déontologique clair », « Nos engagements » | « Notre cadre », six points, lien vers les CGV |
| FAQ, coût | Montants répétés | Renvoi au calculateur « Mon budget réel » |
| FAQ, paiement | Nombre d'échéances par offre | « Selon le tableau des offres », moyens de paiement conservés |
| Tableau | Lignes « Nom de domaine et hébergement » et « Modifications incluses » | Retirées : dites sous le tableau et dans « Notre cadre » |
| Tableau, Autorité | Textes identiques au Vitrine répétés | « Comme le Site Vitrine » |
| Tableau, liens | « Lancer mon projet » (3) et « Détail de l'offre » | « Détail de l'offre » seul |
| Autres | Intertitres, notes, étapes, conseils photo, contact | Raccourcis ; lien « Décrire mon projet » du bas retiré |
| Délai de réponse (toutes pages, balises méta) | 24 h / 24 heures | 24 heures ouvrées |
| Pied de page (15 pages) | © Neybras, Casablanca, Maroc. | Ajout : Neybras Publishing · Bouskoura, Casablanca · ICE 001867551000021 |

Aucun prix modifié, aucune URL renommée. Les données structurées de la FAQ suivent le texte visible.
Les autres mots de la rubrique « Le droit, nous le publions déjà » sont inchangés, dont « revue de référence ».

## Accueil : mots et actions
Comptage automatique du texte affiché, à 1440 px (à 375 px entre parenthèses).

| Mesure | Avant | Après | Écart |
|---|---|---|---|
| Page entière, tous les volets dépliés | 1 705 (1 700) | 1 271 (1 266) | -25,5 % |
| Contenu principal, volets dépliés | 1 628 | 1 188 | -27,0 % |
| Page entière, volets fermés | 1 432 (1 427) | 1 104 (1 099) | -22,9 % |
| Liens, boutons et volets du contenu | 32 | 27 | -5 |
| Dont boutons | 11 | 7 | -4 |
| Liens, boutons et volets de la page | 56 (58) | 51 (53) | -5 |

- Bouton plein : seule la réservation. Ses libellés restent inchangés (« Réserver 30 minutes », avec ou sans « (sans engagement) »).
- « Ou décrire mon projet par écrit » : une fois dans le contenu. Le pied de page, commun au site, garde « Décrire mon projet ».

## Calculateur
Inchangé et fonctionnel à 375 et 1440 px : 24 combinaisons (trois offres, deuxième langue, forfait ou non, DH et F CFA) donnent un texte identique avant et après. `calculateur_ouvert` est émis une fois. Son code n'a pas été modifié.

## Lighthouse mobile
Lighthouse 13.6.0, Chrome sans interface, profil mobile par défaut, serveur local avec Brotli, médiane de 3 passages. Avant = `main`, mesuré juste avant « après ».

| Accueil | Performance | Accessibilité | Bonnes pratiques | SEO |
|---|---|---|---|---|
| Avant | 100 | 100 | 100 | 100 |
| Après | 100 | 100 | 100 | 100 |

Offres : 92 / 100 / 100 / 100. Site Vitrine : 100 partout (après).
Un premier passage donnait un SEO de 92 sur l'accueil (lien masqué sans adresse) : corrigé, puis remesuré.
Le décalage visuel (CLS) de l'accueil passe de 0 à 0,017.

## Affichage et blocs masqués
- Aucun débordement horizontal à 375 ni à 1440 px, aucune erreur JavaScript.
- Invisibles par défaut : pilote, témoignages, interlocutrice, packs, photographe, numéros, contributeurs.
- Essai avec des valeurs fictives, non enregistrées : l'interlocutrice exige photo **et** confirmation ; le lien et la ligne du magazine s'affichent ; les boutons de réservation suivent `booking.url` ; les liens WhatsApp secondaires restent.
- Aucun lien de réservation fourni : `booking.url` reste vide.

## Grille (auto-évaluation)
| Critère | Avant (la vôtre) | Après | Cible | Justification |
|---|---|---|---|---|
| Haut de gamme | 7 | 7 | 8 | Page plus calme, mais aucun changement visuel de fond et aucune photographie. |
| Clarté | 7 | 8 | 8 | Sous-titre sans jargon, un seul bloc « cadre », prix à deux endroits principaux. Le tableau reste dense. |
| Réassurance | 5 | 5 | 7 | Identité légale et fait corrigé, mais ni visage, ni témoignage, ni numéros consultables. |
| Conversion | 7 | 8 | 8 | Moins de portes d'entrée. Non mesuré : aucune donnée de fréquentation. |

La cible de réassurance dépend du portrait, de l'adresse des numéros et, à terme, de témoignages.

## Données [À FOURNIR]
| Donnée | Fichier | Effet |
|---|---|---|
| Portrait professionnel, puis confirmation | `js/config.js` > `quiRepond.photo` et `confirme: true` | Affiche « Votre interlocutrice » |
| Adresse des numéros parus | `js/config.js` > `magazine.numerosUrl` | Lien « Lire les numéros parus » |
| Nombre de contributeurs publiés | `js/config.js` > `magazine.contributeurs` | Ligne factuelle |
| Lien de prise de rendez-vous | `js/config.js` > `booking.url` | Les boutons quittent WhatsApp |

## Ce que je n'ai pas pu vérifier
- Les faits sur Neybras Magazine (rythme trimestriel, contributeurs) : repris de vos indications.
- Le texte « Votre interlocutrice » au regard de votre organisation réelle.
- L'envoi réel du formulaire et la réception.
- Un vrai téléphone, Safari, un lecteur d'écran.
- Les scores en ligne (PageSpeed) de cette branche.
- Lighthouse sur les pages autres que l'accueil, Offres et Site Vitrine.
- La compréhension par un avocat non technique.
