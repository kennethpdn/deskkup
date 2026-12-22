# Deskkup — Refonte de la landing page (prototype)

Prototype statique haute fidélité de la nouvelle page d'accueil Deskkup, direction artistique « L'atelier solaire » : fond papier os, encre, teck brûlé, vert profond, typographies Instrument Serif / Instrument Sans / IBM Plex Mono, grille 12 colonnes, filets fins et motif récurrent de la règle de hauteur **72 cm ↔ 120 cm**.

## Lancer le prototype

Aucun build n'est nécessaire. Depuis la racine du dossier :

```bash
python -m http.server 4173 --bind 127.0.0.1
```

Puis ouvrir <http://127.0.0.1:4173/>.

> Les polices viennent de Google Fonts (connexion requise pour le rendu exact) ; les images sont locales.

## Structure

```
index.html            Page complète (header, hero, quiz, gamme, configurateur, ergonomie, matières, preuves, écosystème, pros, FAQ, CTA, footer, panier, modale)
styles.css            Feuille de style unique (tokens, composants, responsive, accessibilité)
script.js             Interactions : quiz 4 questions (solo / équipe), configurateur (bureau + écosystème), panier + WhatsApp, modale projet, ergonomie, FAQ
assets/
  brand/              Logo sombre, logo clair, favicon (déclinés du logo Deskkup)
  photos/             Photos d'ambiance (webp) : Pexels + 4 visuels de setup fournis par Deskkup (hero, création de contenu, ergonomie)
  products/           Visuels studio Deskkup — 12 bureaux (Teck, Mélina, HDF × piétement noir/blanc) + écosystème (moniteurs 34″, lampadaire, 4 claviers, casque, desk pad, caisson)
```

## Parcours & fonctionnalités

- **Hero AIDA** : promesse 72 / 120 cm, photo debout, règle de hauteur, preuves rapides.
- **Quiz « Quel poste est fait pour vous ? »** : 4 questions, sans inscription.
  - Branche **solo** (e-commerce, digital, création de contenu, bureau) → recommandation produit (finition, dimensions, prix) + envoi vers le configurateur ou WhatsApp.
  - Branche **équipe** (2–10, open space 10+) → cadrage du projet (contexte, nombre de postes, priorité) → demande de proposition via la modale (message WhatsApp prérempli).
- **Gamme par usage** : 6 cartes photo-first (e-commerce, création de contenu, freelance, digital multi-écrans, particulier/étudiant, équipe/open space). Chaque carte préremplit le configurateur.
- **Configurateur** : les 12 finitions du catalogue Deskkup (Teck, Mélina, HDF Noir / Blanc / Clair / Marron × piétement noir ou blanc), 2 dimensions (120 × 60, 160 × 70 à +15 000 F), curseur de hauteur 72 → 120 cm avec règle animée, **options « Complétez votre setup »** (moniteur 34″, moniteur 34″ + HP, lampadaire, 4 claviers LX87/LX106, casque LDON R5, desk pad, caisson — choix exclusif entre les deux moniteurs), prix total en direct, ajout au panier (bureau + options cochées), copie de la configuration.
- **Écosystème — « Bien plus que des bureaux. Tout votre setup. »** : les 10 accessoires du catalogue (visuels studio Deskkup, statut Disponible / Sur commande / Bientôt, prix, description). Articles en stock : ajout direct au panier ; articles sur commande : précommande via la modale projet préremplie ; moniteur + haut-parleurs : alerte disponibilité.
- **Ergonomie** : bascule assis (72 cm) / debout (120 cm), photos et textes associés.
- **Matières & atelier** : Teck, Mélina, HDF + visuels d'atelier.
- **Preuves** : bandeau teck (2 showrooms, 4 jours ouvrés en stock, garantie moteur 12 mois, 70 / 120 kg).
- **Pros & projets** : 3 services (sourcing & importation, fabrication sur mesure, aménagement d'espaces) + déroulé en 4 étapes + modale de brief.
- **FAQ**, **CTA final**, **footer** (showrooms Sètovi & Oriygnco, réseaux, liens).
- **Panier** : tiroir latéral, quantités, total, message de commande WhatsApp prérempli incluant bureau et accessoires (pas de paiement en ligne), persisté en `localStorage`.

### Tarifs utilisés dans le prototype

| Finition | 120 × 60 cm | 160 × 70 cm (+15 000 F) |
| --- | --- | --- |
| HDF Noir & Noir / Noir & Blanc / Blanc & Noir / Blanc & Blanc / Clair & Noir / Clair & Blanc / Marron & Noir / Marron & Blanc | 130 000 F | 145 000 F |
| Mélina & Noir / Mélina & Blanc | 150 000 F | 165 000 F |
| Teck & Noir / Teck & Blanc | 160 000 F | 175 000 F |

Les 12 finitions reprennent les 12 bureaux du catalogue Deskkup (`deskkup.com/catalog`) avec leurs prix de départ (130 000, 150 000, 160 000 F) ; l'option 160 × 70 à +15 000 F et le supplément éventuel par finition restent à valider avec la grille tarifaire complète Deskkup.

| Accessoire (écosystème) | Prix | Statut affiché | Action |
| --- | --- | --- | --- |
| Moniteur Incurvé 34″ VA (3440 × 1440, 144 Hz) | 200 000 F | Sur commande | Précommander (modale) |
| Moniteur Incurvé 34″ VA avec haut-parleurs | 210 000 F | Bientôt | Me prévenir (modale) |
| Lampadaire Tripode | 45 000 F | Sur commande | Précommander (modale) |
| Tapis de bureau Desk Pad | 7 000 F | Disponible | Ajouter au panier |
| Clavier Mécanique LX87 – Forest Green | 35 000 F | Disponible | Ajouter au panier |
| Clavier Mécanique LX87 – Cheese White | 35 000 F | Disponible | Ajouter au panier |
| Clavier Mécanique LX106 – Noir | 40 000 F | Disponible | Ajouter au panier |
| Clavier Mécanique LX106 – Blanc | 40 000 F | Disponible | Ajouter au panier |
| Casque Sans Fil LDON R5 | 30 000 F | Disponible | Ajouter au panier |
| Caisson 3 Tiroirs | 40 000 F | Sur commande | Précommander (modale) |

Statuts et prix repris du catalogue Deskkup (`deskkup.com/catalog`) : en stock = livraison sous 4 jours ouvrés ; sur commande = précommande fournisseur, environ 2,5 mois. À confirmer avec Deskkup (notamment le statut exact du caisson et du lampadaire, et la disponibilité du moniteur avec haut-parleurs).

## Contenus à remplacer avant mise en ligne

- **Photos de personnes** : visuels d'ambiance Pexels (voir crédits ci-dessous), utilisés comme placeholders pour le prototype — à remplacer par un shooting Deskkup (équipe, clients, atelier, showroom). Aucune n'est présentée comme un client réel.
- **Photos de setup (hero, création de contenu, ergonomie)** : quatre visuels fournis par Deskkup (voir tableau dédié) ; originaux HD et droits d'utilisation à confirmer avant mise en ligne.
- **Témoignages** : volontairement absents (aucun faux avis) ; les preuves affichées sont factuelles.
- **Visuels produits** : rendus studio existants Deskkup, fond beige d'origine conservé dans le configurateur. Les visuels `monitor-34-hp.png`, `keyboard-lx87-white.png`, `keyboard-lx106-black.png`, `keyboard-lx106-white.png`, `headset-ldon-r5.png` et les visuels des finitions Mélina & Blanc, HDF Noir & Blanc, HDF Blanc & Noir, HDF Clair & Blanc, HDF Marron & Noir / Blanc ont été récupérés depuis `media.deskkup.com` (mêmes sources que le catalogue) ; les autres étaient déjà présents.
- **Prix, délais, garanties** : repris des pages publiques Deskkup ; le bimoteur 120 kg est annoncé « bientôt disponible » avec précommande par WhatsApp.

## Crédits photos (Pexels)

Photos téléchargées depuis Pexels et converties en WebP (licence Pexels, utilisation libre) :

| Fichier | ID Pexels |
| --- | --- |
| hero-alt.webp | 15356222 |
| quiz-solo.webp | 27178153 |
| quiz-team.webp | 8547344 |
| ecom.webp | 7552726 |
| freelance.webp | 5076521 |
| digital.webp | 41717363 |
| particulier.webp | 6937823 |
| atelier-main.webp | 6790757 |
| atelier-detail.webp | 23325513 |
| pros-wide.webp | 9301506 |
| pros-meeting.webp | 7971358 |
| cta.webp | 10107713 |
| team-wide.webp | 9301262 |
| corporate.webp | 8872698 |

### Photos de setup fournies par Deskkup (hors Pexels)

Quatre visuels de setups réels fournis par Deskkup remplacent les anciennes photos Pexels, convertis en WebP (736 × 981 px, qualité 86) :

| Fichier | Emplacement | Contenu |
| --- | --- | --- |
| hero.webp | Hero (à droite du titre) | Bureau assis-debout à la maison, grand écran, portable, tablette, éclairage bleu |
| creator.webp | Carte « Création de contenu » | Écran incurvé, portable, clavier mécanique, lampadaire, lumière chaude |
| ergo-seated.webp | Ergonomie — « Assis · 72 cm » | Homme assis à son bureau assis-debout (PC tour au sol, mur à lattes) |
| ergo-standing.webp | Ergonomie — « Debout · 120 cm » | Homme debout devant son bureau, stores à lattes et affiche « Stay Humble » |

Résolution source limitée (736 × 981) : prévoir des originaux plus grands pour un rendu net en écran Retina, et vérifier les droits d'utilisation / crédits avant mise en ligne.

URL source : `https://images.pexels.com/photos/<ID>/pexels-photo-<ID>.jpeg`.

## Accessibilité & performance

- Structure sémantique, lien d'évitement, focus visible, labels ARIA sur les contrôles du quiz, du configurateur et du panier.
- `prefers-reduced-motion` respecté (animations et défilement doux désactivés).
- Grands titres et textes en `clamp()`, cibles tactiles ≥ 40 px sur mobile.
- Images en WebP, `loading="lazy"` hors hero, dimensions déclarées pour limiter les décalages.

## Prochaines étapes suggérées

1. Portage Next.js (App Router) : composants `Hero`, `Quiz`, `PersonaGrid`, `Configurator`, `CartDrawer`, `LeadDialog` ; état panier/quiz en `localStorage` ou contexte.
2. Branchement du panier et des demandes pro sur le vrai back-office / WhatsApp Business.
3. Shooting photo Deskkup (Cotonou) et remplacement des visuels d'ambiance.
4. Recette tarifaire et légale (CGV, mentions) avant mise en production.
