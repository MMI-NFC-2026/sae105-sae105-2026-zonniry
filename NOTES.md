# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette

- Ticket client #2 : traité d’abord dans Figma, puis dans le site. Ce n’était pas compliqué de trouver une idée qui respecte la charte et la direction artistique : c’est juste une petite réorganisation de la page. J’ai ajouté sur la page des sorties, entre l’introduction et les filtres, une section « Nos niveaux » : trois cartes (Facile, Moyen, Sportif) qui reprennent l’étiquette des cartes de sorties et l’encadré des infos pratiques, avec toujours le même ordre de lignes (distance, dénivelé, durée, public) pour comparer d’un coup d’œil. J’ai choisi des cartes plutôt qu’un tableau, car elles gardent la direction artistique du projet. Le texte du client est repris à la lettre, y compris le « ou » du niveau Sportif. J’ai choisi de mettre les icônes en terre cuite (`--accent-secondaire`).
- La maquette suit le site : la légende de la vidéo, les logos des partenaires, le plan d’accès OpenStreetMap et le texte complet des crédits (mentions légales) y ont été reportés, car le HTML doit correspondre à la maquette. Mettre la maquette à jour à chaque changement est une contrainte, car ce n’est qu’un prototype et c’est long à faire ; avec l’aide de l’IA, ce n’est pas un problème.
- Suite au retour sur la maquette (variables, styles de texte, contrastes faibles sur la fiche sortie), la fiche Raquettes a été remise sur le modèle de la fiche Crêtes : mêmes variables et styles, libellés en `--texte-doux` lisibles sur le fond vert pâle. Les deux fiches partagent le même HTML et le même CSS ; seules la disposition et la taille des coches ont changé, les textes et les images sont identiques.
- La maquette Figma reste la référence prioritaire : quand `CONTENU.md` et Figma divergent, je suis Figma (par exemple, le menu contient Accueil, Les sorties, Le club, Contact et adhésion ; Mentions légales est seulement dans le pied de page).
- J’ai exporté moi-même en SVG les icônes et le logo depuis la page Composants de la maquette, en gardant les couleurs des composants tels qu’ils nous ont été fournis. Le logo de l’en-tête est donc en #1D2A20, alors que l’instance de l’en-tête l’affiche en vert (#3B6637) : c’est un choix assumé, pour montrer que j’utilise les composants de la maquette.
- Comme les icônes sont chargées en `<img>` (comme dans le corrigé du TP), leur couleur ne peut pas changer en CSS : les icônes posées sur fond sombre ont donc une variante `-clair` (#D8E5C0 ou #F4F1E8), comme le `logo-white` du TP.

## Le HTML

- « Nos niveaux » : une `<section>` avec un `<h2>`, une liste `<ul>` de 3 cartes, et dans chaque carte une liste de définitions `<dl>` (libellé en `<dt>`, valeur en `<dd>`) ; les icônes sont décoratives (`alt=""`) puisque le libellé est écrit à côté.
- Partenaires : J’ai fait dessiner 4 logos dans la maquette (composants « Logo partenaire », aux couleurs de la charte), placés dans la page le-club de Figma ; dans le HTML, chaque logo est une image dont le `alt` est le nom du partenaire, comme au TP 3.
- Le squelette commun complet est en place sur les 8 pages : lien d’évitement, `<header>` (logo vers l’accueil, menu natif en `popover` avec son bouton de fermeture et `aria-current="page"`), `<main id="contenu">`, `<footer>` (coordonnées du club, courriel en `mailto:`, téléphone en `tel:`, navigation secondaire, mention ©). Aucun `h1` dans l’en-tête.
- J’ai suivi la manière de faire du corrigé du TP 5 : au jalon 1, HTML sans classes (elles sont arrivées avec le CSS au jalon 2), icônes en `<img>` dans `assets/icons/`, cartes en `ul > li > article`, infos pratiques en `<dl>`, dates dans `<time datetime>`, filtre en vrai `<form>` avec `<label>`, `<select>` et bouton.
- Les textes sont copiés de `CONTENU.md` sans les retaper ; les espaces insécables sont écrites `&nbsp;` et `&#8239;` pour être visibles dans le code. Le « ▾ » des libellés a été retiré : c’est la convention du wireframe pour signaler une liste déroulante.
- Seules les deux sorties qui ont leur page (les crêtes et les raquettes) ont un titre cliquable ; les quatre autres n’ont pas de lien, pour ne pas mener vers une page qui n’existe pas.
- La page 404 utilise des chemins qui commencent par « / » : elle peut s’afficher à n’importe quelle adresse du site.
- Validateur W3C : 0 erreur sur les 8 pages. HeadingsMap : un seul `h1` par page, aucun niveau sauté.

## Le CSS

- Une seule feuille, `css/style.css`, en 4 parties commentées (variables, bases, blocs, utilitaires), comme au TP 4.
- Variables : la palette de la charte d’abord, puis les rôles repris de la collection « Charte » de Figma (`--surface`, `--surface-alt`, `--texte`, `--texte-doux`, `--accent`…), jamais nommés par leur couleur. Les tailles de texte, l’échelle d’espacement (4 à 64 px, en `rem`) et les rayons viennent aussi de Figma. Seules `--gouttiere` (24 px) et `--cible` (44 px) restent en `px`.
- Polices : 4 graisses, car la maquette les utilise (Nunito 600 et 800 pour les titres, Nunito Sans 400 et 700 pour le texte), en `.woff2` avec `@font-face` et `font-display: swap`. La maquette Figma et les consignes des profs passent en priorité.
- Composants en BEM, un seul jeu de règles par bloc, sans règle propre à une page : en-tête, menu, vague, accroche, étiquette, bouton, carrousel, carte de sortie, étapes, témoignage, pied de page, niveaux (ticket #2), plus l’utilitaire `.sr-only`.
- Menu : popover natif du TP 5, plein écran sombre avec un fondu (`@starting-style`, `allow-discrete`), page bloquée quand il est ouvert. Le logo clair du menu ouvert a été ajouté dans le `<nav>`, car le panneau passe au-dessus de l’en-tête. Le validateur CSS ne connaît pas encore `@starting-style`, qui vient du code fourni au TP 5.
- Marges verticales vers le bas uniquement, et `display: flow-root` sur les sections colorées pour bloquer la fuite des marges.
- Menu ouvert : en le testant au clavier, la touche Tab sortait du panneau et allait sur le bouton de l’accroche, caché dessous. Le TP 5 demande que le focus ne soit jamais caché sous le panneau : tant que le menu est ouvert, ce qu’il recouvre passe en `visibility: hidden` (avec `:has()`), ce qui le sort de l’ordre de tabulation.
- États interactifs : `:hover`, `:focus-visible` et `:active` sur tous les liens et les boutons, comme le demande le TP 5.
- Focus clavier : un contour en `currentColor`, lisible sur les fonds clairs comme sur le fond sombre (la couleur d’accent ne passait pas sur le vert foncé : 1,97:1).
- Le bouton « Toutes les sorties du printemps » a une marge intérieure de 12 px au lieu de 24 : dans Figma, son libellé dépasse déjà de la marge, et c’est la seule façon de le garder sur une ligne comme dans la maquette.
- Les cartes de sortie sont entièrement cliquables grâce au lien du titre étendu (`::after`), pour avoir une cible d’au moins 44 × 44 px sans changer l’affichage.
- Lighthouse (mobile), sur les 8 pages à la fin du jalon 3 : 100 en accessibilité, bonnes pratiques et SEO ; 98 à 100 en performance ; entre 104 et 342 Ko par page.
- Contrôles : 0 `!important`, 0 sélecteur d’`#id`, aucune hauteur fixe sur un bloc de texte, aucune page qui déborde au zoom 200 %.
- Jalon 3 : mise en forme des autres pages, une par une d’après Figma et validée à chaque fois (fil d’Ariane, chapô, champs de formulaire, filtres, fiches, club, contact, mentions légales, 404), en réutilisant les mêmes blocs (`champ`, `chapo`, `flux`…) plutôt que des règles propres à une page.
- Un filet d’un pixel apparaissait sous les vagues sur grand écran ou avec un zoom : le tracé de la vague dépasse maintenant un peu sous son cadre et une ombre d’1 px couvre le haut, sans marge négative.

## Le défi de ma charte

- Défi « formes organiques » de la charte « Naturel », repris des valeurs de la maquette :
  - images en arche (accroche de l’accueil, photo des fiches) : haut en demi-cercle de 156 px et coins du bas à 8 px, avec un `border-radius` à 4 valeurs ;
  - galerie des fiches : photos carrées en arche, avec `border-radius: 50% 50% … / 50% 50% …` (syntaxe horizontal / vertical), pour garder un demi-cercle quelle que soit la largeur ;
  - cartes de sorties aux coins asymétriques (32 px en haut à gauche et en bas à droite, 4 px ailleurs), la photo suit les coins grâce à `overflow: hidden` ;
  - encadrés (infos pratiques, niveaux, filtres, citation, vidéo, plan) aux coins asymétriques 24 / 8 px ;
  - séparateurs ondulés entre les sections et au-dessus du pied de page, en SVG dans le HTML.
- Le contour de focus du titre des cartes reste entier malgré les coins arrondis (vérifié au clavier).
- J’ai trouvé ce défi intéressant : j’aime beaucoup la charte qui m’a été donnée, et la façon dont les formes et les couleurs ont été choisies et mises en valeur donne un rendu très professionnel. Les arches et les coins asymétriques cassent la densité de texte des pages, ce qui donne un rendu simple et pro.

## L’accessibilité

- Couleurs : dès la maquette, j’ai mis les couleurs de la charte en variables et je les ai utilisées au bon moment, pour garder un site homogène tout en respectant les règles d’accessibilité (contrastes).
- Lien d’évitement « Aller au contenu principal » sur chaque page, vers `main#contenu`.
- Fil d’Ariane en `<nav aria-label="Fil d’Ariane">` avec une `<ol>` et `aria-current="page"` ; chaque `<nav>` a son propre `aria-label` (Navigation principale, Fil d’Ariane, Navigation secondaire).
- `alt` rédigés selon la fonction de l’image : description pour les photos de sorties (d’après `CONTENU.md`), `alt=""` pour les icônes décoratives, et le rôle de l’icône quand elle remplace un libellé (« Courriel », « Téléphone », « Ouvrir le menu »…).
- Vidéo : elle n’a pas de son. Des sous-titres n’auraient rien à transcrire : comme au TP 2 (WCAG 1.2.1), elle a `muted` et une légende qui décrit ce qu’on y voit. Le kit parlait d’une vidéo « sous-titrée », sans doute prévue avec du son ; la légende a été changée aussi dans Figma.
- Formulaires : chaque champ a son `label` relié par `for`/`id`, les bons `type` et `autocomplete`, et le texte d’aide du courriel est relié par `aria-describedby`.
- Les 11 liens « Unsplash » des crédits menaient vers 11 photos différentes avec le même intitulé : chacun a maintenant un `aria-label` distinct (« Unsplash : Accroche, photo de Gregory DALLEAU »…). Le texte visible « Unsplash » ne change pas, donc la maquette est respectée, et l’étiquette commence par ce texte visible pour rester cohérente avec ce qui est affiché.

- Vérification finale (les 5 gestes du brief) : 0 erreur au validateur W3C (HTML et CSS, hors `@starting-style` du TP 5), aucun texte sous 4,5:1, parcours complet au clavier avec un contour de focus visible et jamais caché, aucun débordement au zoom 200 % sur les 8 pages, Lighthouse à 100 en accessibilité partout.

## Le poids des pages

- Les 11 photographies viennent d’Unsplash (voir `CREDITS.md`) et étaient fournies en JPEG de 1920 px, environ 5 Mo au total. Elles ont été recadrées aux proportions de la maquette et converties en AVIF avec l’aide de l’IA : 1200 × 800 px pour l’accroche, 800 × 533 px pour les cartes et les fiches, 800 × 800 px pour les galeries, environ 540 Ko au total. La photo des raquettes a été recadrée à la main pour garder les randonneurs dans l’image.
- Les fichiers produits avec l’IA (photos et plan d’accès) contiennent un certificat de provenance (C2PA) ajouté automatiquement, de quelques kilo-octets par fichier. Je les ai gardés par rapidité et praticité. Les originaux sont conservés dans `medias/`. Ces certificats sont gênants : je vais refaire moi-même les conversions en AVIF pour les retirer, même si cela prend plus de temps.
- La vidéo du club (Aman Sandhu, Pexels) était en 2560 × 1440 et pesait 60 Mo. Le prof nous a demandé de ne pas dépasser 50 Mo par fichier sur GitHub : j’ai pris cette contrainte en compte, et la vidéo a été réduite en 1280 × 720, sans son, à 7,7 Mo (36 s). Je l’ai choisie plutôt qu’une vidéo de 9 s, car elle montre vraiment un groupe en sortie sur une crête. La légende annonçait « 1 min 30 » : elle décrit maintenant la vidéo et donne sa vraie durée (36 s), sur le site et dans Figma.
- Le plan d’accès est une capture d’OpenStreetMap que j’ai faite, recadrée aux proportions de la maquette (800 × 513 px, environ 45 Ko), avec le crédit « © les contributeurs d’OpenStreetMap ».
- La vidéo réduite, son image d’aperçu et le plan d’accès ont été préparés avec l’IA : ils contiennent aussi le certificat de provenance (C2PA), environ 6 Ko par fichier, comme les logos des partenaires générés en SVG.
- Les icônes SVG, je les ai exportées moi-même depuis Figma : elles pèsent moins de 1 Ko chacune.
- Les 4 polices sont des `.woff2` limités aux caractères latins (Fontsource, licence OFL) : environ 60 Ko au total, contre 3,8 Mo pour le téléchargement Google Fonts en `.ttf`.

## Le JavaScript

- Un seul script, `js/script.js`, chargé en `<script type="module">` comme dans les TP R112 : le carrousel des prochaines sorties de l’accueil, en JavaScript vanilla, sans bibliothèque.
- Amélioration progressive : sans JavaScript, les trois cartes sont empilées comme dans la maquette, tout le contenu reste visible. Le script ajoute la classe `carrousel--actif`, qui transforme la liste en carrousel horizontal (base du cours : `display: flex`, `overflow`, `scroll-snap-type: x mandatory`, `scroll-snap-align: center`, `flex: 0 0 100%`), puis affiche les flèches de la maquette.
- Les flèches font défiler d’une carte (écart mesuré avec `getBoundingClientRect()`, comme dans le cours) et le texte « Sortie 1 sur 3 » se met à jour, y compris quand on glisse au doigt ; il est annoncé aux lecteurs d’écran (`aria-live`). Les boutons ont un `aria-label` et pilotent la liste (`aria-controls`). Au début et à la fin, le bouton s’efface avec `aria-disabled` plutôt que `disabled`, pour que le focus clavier ne disparaisse pas. Le défilement doux est coupé si l’utilisateur demande à réduire les animations.
- Choix personnel sur la barre de défilement du carrousel : elle s’affichait sous les cartes sur ordinateur et cassait la DA, donc je l’ai d’abord fait retirer. Après réflexion, je l’ai fait remettre, car sans elle on ne voit pas directement que c’est un carrousel : c’est un vrai problème d’accessibilité. Elle est gardée, mais fine et aux couleurs de la charte (`scrollbar-width: thin`, `scrollbar-color` en `--texte-doux`), avec un petit espace sous les cartes. Les flèches et le texte « Sortie 1 sur 3 » de la maquette le signalent aussi, et sans JavaScript il n’y a pas de carrousel du tout (cartes empilées).
- Cette partie a été assez facile et rapide. Il faut faire attention aux éléments que le navigateur ajoute de lui-même, comme cette barre de défilement, et peser la DA face à l’accessibilité : ici, l’accessibilité l’a emporté.

## L’IA

- **Demande** : écrire le HTML sémantique des 8 pages (squelette commun avec en-tête, menu et pied de page compris) en suivant le corrigé du TP 5, `CONTENU.md` et la maquette Figma, optimiser les photos, préparer la vidéo, les logos des partenaires et le plan d’accès, en me posant des questions avant chaque étape.
- **Production** : les 8 pages HTML avec leur en-tête et leur pied de page, les photos en AVIF, la vidéo réduite, les logos des partenaires, le plan d’accès (capture OpenStreetMap recadrée), les `aria-label` des crédits Unsplash, et des vérifications automatiques (validateur, plan des titres, `alt`, dates, comparaison du texte avec `CONTENU.md`). Au jalon 2 : `style.css` (variables, bases, en-tête, menu, pied de page et accueil) et les classes BEM dans le HTML. Au jalon 3 : pour le ticket #2, la section « Nos niveaux » (HTML et CSS) et sa mise à jour dans Figma (cartes, icônes en terre cuite, légende et plan d’accès de la page contact) ; puis le CSS des autres pages, page par page d’après Figma, et le CSS du défi des formes organiques.
- **Vérifications et corrections** : j’ai fait mes choix à chaque étape (menu d’après Figma, `alt`, filtre comme le corrigé, liens Unsplash sans changer l’affichage). J’avais d’abord reporté l’en-tête et le pied de page au jalon 2, puis je les ai fait remettre dès le HTML, comme au TP 2. J’ai refait moi-même l’export des icônes depuis Figma et renommé les boutons du carrousel pour qu’ils correspondent au HTML. J’ai aussi fait relire le travail par Gemini, et corrigé les phrases de sa proposition qui ne correspondaient pas à la réalité. Au jalon 2, j’ai comparé le rendu à la maquette section par section, choisi de garder l’écart de 4 px du pied de page présent dans Figma, et ajouté moi-même la flèche claire des boutons. J’ai survolé le HTML et le CSS produits par l’IA plutôt que de tout relire ligne par ligne, car elle est très fiable sur ce code ; mes vérifications ont surtout porté sur la logique et sur le respect des demandes. L’IA a quand même inventé un titre pour le ticket #2 dans ces notes : je l’ai fait retirer.
- **Ce que j’en retiens** : le projet a été plus facile à réaliser avec l’aide de l’IA, et j’ai bien compris son utilité en développement web, où elle est extrêmement efficace. Mais il faut vraiment être derrière : Claude et Gemini ont fait des erreurs dans des domaines simples, en ne voyant pas des erreurs de logique, alors que sur le HTML et le CSS ils sont très efficaces, donc j’y fais moins attention. Ce qui m’a permis de travailler plus vite que sans l’IA, tout en restant en accord avec les demandes : des vérifications régulières, demandées explicitement, plusieurs IA pour se vérifier entre elles, des prompts clairs et concis, et l’obligation pour l’IA de me poser des questions avant chaque étape.
