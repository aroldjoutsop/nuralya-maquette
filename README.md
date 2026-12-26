# Nuralya Conciergerie (maquette)

Site d'une page, sans installation : HTML, CSS et JavaScript simples.

## Ouvrir
Télécharge le dossier et double-clique sur `index.html`.

## Changer la marque
Tout est dans `config.js` : nom, ville, couleurs, textes, adresses, menus, prix, contacts.
Les photos sont dans `img/`. Garde le même nom de fichier pour en remplacer une. Pour une nouvelle photo, ajoute aussi sa ligne dans `js/photos.js`.
Photo d'accueil : `img/hero.webp` (ordinateur) et `img/hero-telephone.webp` (téléphone).

## Après le 31 décembre
Dans `config.js`, bloc `reveillon` : mets `afficher: false`. La section et ses liens disparaissent.

## Activer WhatsApp et le formulaire
Dans `config.js`, bloc `contact` : mets `envoiActif: true` et ton numéro international sans signe ni espace dans `whatsapp`.
Tant que `envoiActif` vaut `false`, rien ne part : le site montre seulement le message.
Le formulaire ouvre aussi WhatsApp, sauf si tu donnes une adresse de réception dans `formulaireUrl`.

## Avant la mise en ligne
- Complète `mentions.html`.
- Remplace les adresses, prix et textes inventés par les vrais.
- Retire la ligne `<meta name="robots" content="noindex">` de `index.html` pour apparaître sur Google.
- Dépose le dossier sur n'importe quel hébergement de fichiers statiques.

## Droits
Marque, adresses, menus et textes sont inventés pour cette maquette. Photos : voir `CREDITS.md`. Polices Marcellus et Jost sous licence OFL (`fonts/OFL.txt`).
