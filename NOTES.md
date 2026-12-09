# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette

- La maquette Figma reste la référence prioritaire : quand `CONTENU.md` et Figma divergent, je suis Figma (par exemple, le menu contient Accueil, Les sorties, Le club, Contact et adhésion ; Mentions légales est seulement dans le pied de page).
- J’ai exporté moi-même en SVG les icônes et le logo depuis la page Composants de la maquette, en gardant les couleurs des composants tels qu’ils nous ont été fournis. Le logo de l’en-tête est donc en #1D2A20, alors que l’instance de l’en-tête l’affiche en vert (#3B6637) : c’est un choix assumé, pour montrer que j’utilise les composants de la maquette.
- Comme les icônes sont chargées en `<img>` (comme dans le corrigé du TP), leur couleur ne peut pas changer en CSS : les icônes posées sur fond sombre ont donc une variante `-clair` (#D8E5C0 ou #F4F1E8), comme le `logo-white` du TP.

## Le HTML

- Le squelette commun complet est en place sur les 8 pages : lien d’évitement, `<header>` (logo vers l’accueil, menu natif en `popover` avec son bouton de fermeture et `aria-current="page"`), `<main id="contenu">`, `<footer>` (coordonnées du club, courriel en `mailto:`, téléphone en `tel:`, navigation secondaire, mention ©). Aucun `h1` dans l’en-tête.
- J’ai suivi la manière de faire du corrigé du TP 5 : HTML sans classes à ce stade (elles arrivent avec le CSS), icônes en `<img>` dans `assets/icons/`, cartes en `ul > li > article`, infos pratiques en `<dl>`, dates dans `<time datetime>`, filtre en vrai `<form>` avec `<label>`, `<select>` et bouton.
- Les textes sont copiés de `CONTENU.md` sans les retaper ; les espaces insécables sont écrites `&nbsp;` et `&#8239;` pour être visibles dans le code. Le « ▾ » des libellés a été retiré : c’est la convention du wireframe pour signaler une liste déroulante.
- Seules les deux sorties qui ont leur page (les crêtes et les raquettes) ont un titre cliquable ; les quatre autres n’ont pas de lien, pour ne pas mener vers une page qui n’existe pas.
- La page 404 utilise des chemins qui commencent par « / » : elle peut s’afficher à n’importe quelle adresse du site.
- Validateur W3C : 0 erreur sur les 8 pages. HeadingsMap : un seul `h1` par page, aucun niveau sauté.

## Le CSS

- Une seule feuille, `css/style.css`, en 4 parties commentées (variables, bases, blocs, utilitaires), comme au TP 4.
- Variables : la palette de la charte d’abord, puis les rôles repris de la collection « Charte » de Figma (`--surface`, `--surface-alt`, `--texte`, `--texte-doux`, `--accent`…), jamais nommés par leur couleur. Les tailles de texte, l’échelle d’espacement (4 à 64 px, en `rem`) et les rayons viennent aussi de Figma. Seules `--gouttiere` (24 px) et `--cible` (44 px) restent en `px`.
- Polices : 4 graisses, car la maquette les utilise (Nunito 600 et 800 pour les titres, Nunito Sans 400 et 700 pour le texte), en `.woff2` avec `@font-face` et `font-display: swap`. La maquette Figma et les consignes des profs passent en priorité.
- Composants en BEM, un seul jeu de règles par bloc, sans règle propre à une page : en-tête, menu, vague, accroche, étiquette, bouton, carrousel, carte de sortie, étapes, témoignage, pied de page, plus l’utilitaire `.sr-only`.
- Menu : popover natif du TP 5, plein écran sombre avec un fondu (`@starting-style`, `allow-discrete`), page bloquée quand il est ouvert. Le logo clair du menu ouvert a été ajouté dans le `<nav>`, car le panneau passe au-dessus de l’en-tête. Le validateur CSS ne connaît pas encore `@starting-style`, qui vient du code fourni au TP 5.
- Marges verticales vers le bas uniquement, et `display: flow-root` sur les sections colorées pour bloquer la fuite des marges.
- Menu ouvert : en le testant au clavier, la touche Tab sortait du panneau et allait sur le bouton de l’accroche, caché dessous. Le TP 5 demande que le focus ne soit jamais caché sous le panneau : tant que le menu est ouvert, ce qu’il recouvre passe en `visibility: hidden` (avec `:has()`), ce qui le sort de l’ordre de tabulation.
- États interactifs : `:hover`, `:focus-visible` et `:active` sur tous les liens et les boutons, comme le demande le TP 5.
- Focus clavier : un contour en `currentColor`, lisible sur les fonds clairs comme sur le fond sombre (la couleur d’accent ne passait pas sur le vert foncé : 1,97:1).
- Le bouton « Toutes les sorties du printemps » a une marge intérieure de 12 px au lieu de 24 : dans Figma, son libellé dépasse déjà de la marge, et c’est la seule façon de le garder sur une ligne comme dans la maquette.
- Les cartes de sortie sont entièrement cliquables grâce au lien du titre étendu (`::after`), pour avoir une cible d’au moins 44 × 44 px sans changer l’affichage.
- Lighthouse (mobile) : 100 en accessibilité, bonnes pratiques et SEO sur l’accueil, une fiche et le contact ; 99 à 100 en performance.
- Contrôles : 0 `!important`, 0 sélecteur d’`#id`, aucune hauteur fixe sur un bloc de texte, aucune page qui déborde au zoom 200 %.
- Pas encore fait : les formes organiques (arche, coins asymétriques), prévues avec le défi de la charte au jalon 3, et la mise en forme des autres pages.

## Le défi de ma charte

## L’accessibilité

- Lien d’évitement « Aller au contenu principal » sur chaque page, vers `main#contenu`.
- Fil d’Ariane en `<nav aria-label="Fil d’Ariane">` avec une `<ol>` et `aria-current="page"` ; chaque `<nav>` a son propre `aria-label` (Navigation principale, Fil d’Ariane, Navigation secondaire).
- `alt` rédigés selon la fonction de l’image : description pour les photos de sorties (d’après `CONTENU.md`), `alt=""` pour les icônes décoratives, et le rôle de l’icône quand elle remplace un libellé (« Courriel », « Téléphone », « Ouvrir le menu »…).
- Formulaires : chaque champ a son `label` relié par `for`/`id`, les bons `type` et `autocomplete`, et le texte d’aide du courriel est relié par `aria-describedby`.
- Les 11 liens « Unsplash » des crédits menaient vers 11 photos différentes avec le même intitulé : chacun a maintenant un `aria-label` distinct (« Unsplash : Accroche, photo de Gregory DALLEAU »…). Le texte visible « Unsplash » ne change pas, donc la maquette est respectée, et l’étiquette commence par ce texte visible pour rester cohérente avec ce qui est affiché.

## Le poids des pages

- Les 11 photographies viennent d’Unsplash (voir `CREDITS.md`) et étaient fournies en JPEG de 1920 px, environ 5 Mo au total. Elles ont été recadrées aux proportions de la maquette et converties en AVIF avec l’aide de l’IA : 1200 × 800 px pour l’accroche, 800 × 533 px pour les cartes et les fiches, 800 × 800 px pour les galeries, environ 540 Ko au total. La photo des raquettes a été recadrée à la main pour garder les randonneurs dans l’image.
- Le plan d’accès est le dessin de ma maquette Figma, exporté en SVG avec l’aide de l’IA.
- Les fichiers produits avec l’IA (photos et plan d’accès) contiennent un certificat de provenance (C2PA) ajouté automatiquement, de quelques kilo-octets par fichier. Je les ai gardés par rapidité et praticité. Les originaux sont conservés dans `medias/`.
- Les icônes SVG, je les ai exportées moi-même depuis Figma : elles pèsent moins de 1 Ko chacune.
- Les 4 polices sont des `.woff2` limités aux caractères latins (Fontsource, licence OFL) : environ 60 Ko au total, contre 3,8 Mo pour le téléchargement Google Fonts en `.ttf`.

## Le JavaScript

## L’IA

- **Demande** : écrire le HTML sémantique des 8 pages (squelette commun avec en-tête, menu et pied de page compris) en suivant le corrigé du TP 5, `CONTENU.md` et la maquette Figma, optimiser les photos et exporter le plan d’accès, en me posant des questions avant chaque étape.
- **Production** : les 8 pages HTML avec leur en-tête et leur pied de page, les photos en AVIF, le plan d’accès en SVG, les `aria-label` des crédits Unsplash, et des vérifications automatiques (validateur, plan des titres, `alt`, dates, comparaison du texte avec `CONTENU.md`). Au jalon 2 : `style.css` (variables, bases, en-tête, menu, pied de page et accueil) et les classes BEM dans le HTML.
- **Vérifications et corrections** : j’ai fait mes choix à chaque étape (menu d’après Figma, `alt`, filtre comme le corrigé, liens Unsplash sans changer l’affichage). J’avais d’abord reporté l’en-tête et le pied de page au jalon 2, puis je les ai fait remettre dès le HTML, comme au TP 2. J’ai refait moi-même l’export des icônes depuis Figma et renommé les boutons du carrousel pour qu’ils correspondent au HTML. J’ai aussi fait relire le travail par Gemini, et corrigé les phrases de sa proposition qui ne correspondaient pas à la réalité. Au jalon 2, j’ai comparé le rendu à la maquette section par section, choisi de garder l’écart de 4 px du pied de page présent dans Figma, et ajouté moi-même la flèche claire des boutons.
