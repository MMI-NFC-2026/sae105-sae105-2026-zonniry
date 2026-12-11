# Point portfolio — SAÉ 105 « Les Semelles du Lomont »

Noah SCHMITT — BUT MMI 1, groupe A1
Compétence « Développer pour le web et les médias numériques », niveau 1

## Mon positionnement

| Apprentissage critique | Mon niveau | Ma preuve |
|---|---|---|
| AC14.01 · Exploiter de manière autonome un environnement de développement efficace et productif | Fait avec aide (IA) | Tag `v1` sur le commit `497ff5a` ; ticket #3 fermé par un commit « closes #3 » ; validateur W3C (0 erreur HTML sur les 8 pages) ; Lighthouse 100 en accessibilité, bonnes pratiques et SEO |
| AC14.02 · Produire des pages Web statiques et fluides utilisant un balisage sémantique efficace | Fait avec aide (IA) | `index.html` : l. 20 lien d'évitement, l. 22 `header`, l. 52 `main`, l. 196 `footer`, l. 28-33 menu `popover` sans JavaScript ; `css/style.css` : l. 86 `prefers-reduced-motion`, l. 226 `:focus-visible` ; aucun débordement au zoom 200 % |
| AC14.03 · Générer des pages Web ou vues à partir de données structurées incluant des interactions simples | Fait avec aide (IA) | `src/js/script.js` : l. 57 boutons du carrousel ; l. 100-103 la lightbox lit `data-full-img`, le `alt` et la légende, puis s'ouvre avec `showModal()` ; l. 114 ouverture au clavier ; `index.html` l. 73 le carrousel |
| AC14.04 · Mettre en ligne une application Web en utilisant une solution d'hébergement standard | Fait seul | https://lessemellesdulomont.noah-schmitt.fr/ (Netlify, CNAME chez Infomaniak, HTTPS) ; `NOTES.md` l. 89-92 |

Je connais les bases et je sais quoi demander, mais pour la création du code, c'est l'IA qui l'a produit pour moi. C'est important de savoir l'utiliser efficacement, car c'est elle qui nous aidera dans le futur. La mise en ligne, je savais déjà la faire.

## Ma trace

**La situation.** Vendredi matin, ticket #3 du client : une lightbox pour agrandir les photos des fiches de sortie, d'abord sur la page « Crêtes du Lomont ». La première version faite par l'IA ne correspondait pas à ce que je voulais.

**Mon argumentation.** J'ai bien géré mon temps, ce qui m'a permis de passer cette SAÉ sans grande difficulté, à part le tout début avec la maquette, qui était vraiment long. J'ai fait le maximum avec le temps que j'avais, puis j'ai demandé à l'IA de finaliser, et elle l'a bien fait en un rien de temps. J'ai quand même dû repasser derrière, car elle a fait quelques erreurs. Pour la lightbox, je lui ai demandé de suivre le rendu du TP 5, de me poser des questions et de me montrer avant d'appliquer : j'ai compris qu'il faut vraiment être clair avec elle et lui demander de poser des questions, c'est super important. La prochaine fois, je lui demanderai de poser des questions dès le début, et je réfléchirai à ce que je veux pour le lui décrire explicitement avant de lui demander de le faire.

**La composante essentielle illustrée :** en utilisant les outils favorisant un développement itératif et collaboratif.
