# On joue à quoi ? / What shall we play?

49 jeux pour une retraite entre amis, en français, en anglais et en camfranglais, avec trois niveaux de difficulté.
L'accueil aide à choisir en quatre questions ou par envie. Le site propose aussi un programme de séjour et un tableau des scores.

## Mettre en ligne avec GitHub Pages

1. Créez un dépôt public sur GitHub.
2. Envoyez à la racine : `index.html`, `contenu.js`, `plus.js`, `versets.js`, `nouveaux.js`, `camfranglais.js`, `images.js`, `jeux.js`, `solo.js`, `pages.js`, `sw.js` et `README.md`.
3. Dans **Settings > Pages**, choisissez **Deploy from a branch**, la branche `main` et le dossier `/ (root)`, puis enregistrez.
4. L'adresse s'affiche sur cette même page une fois la publication terminée.

Chaque jeu indique pour qui il est fait : seul, couple, amis ou connaissances, groupe de retraite (`POUR`, dans `nouveaux.js`).

Chaque jeu a son propre lien : ajoutez son nom à l'adresse, par exemple `#pharisien`, `#quiz` ou `#ange`.

## Jouer sans réseau

Ouvrez le lien une fois avec du réseau sur chaque téléphone. Le site fonctionne ensuite hors ligne.
Les prénoms et les scores restent sur le téléphone utilisé.

## Modifier le contenu

Le contenu est dans `contenu.js`, `plus.js`, `versets.js` et `nouveaux.js`, au format `français|anglais`. La ligne `CLASSEMENT`, à la fin de `nouveaux.js`, fixe l'ordre des jeux.

Le camfranglais est dans `camfranglais.js`. Ce qui n'y est pas s'affiche en français.

Versets : Louis Segond 1910 et World English Bible, textes du domaine public.

## Publier une modification

Le site est gardé sur les téléphones pour s'ouvrir sans réseau. À chaque modification, augmentez `VERSION` dans `sw.js` et les `?v=` dans `index.html` (même nombre), sinon les téléphones garderont l'ancienne version.
