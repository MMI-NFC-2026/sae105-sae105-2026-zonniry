// Interactions du site (R112), chargées en <script type="module"> sur ces pages :
// - carrousel des prochaines sorties : https://lessemellesdulomont.netlify.app/
// - photo agrandie (lightbox, ticket #3) :
//   https://lessemellesdulomont.netlify.app/cretes-du-lomont.html
//   https://lessemellesdulomont.netlify.app/raquettes-ballon-alsace.html

// *** CARROUSEL DES PROCHAINES SORTIES (accueil) ***
// Sans JavaScript, les cartes sont empilées comme dans la maquette.
// Le script transforme la liste en carrousel (classe carrousel--actif : scroll-snap en CSS),
// affiche les flèches Précédent / Suivant et met à jour « Sortie 1 sur 3 ».

const carrousel = document.querySelector(".carrousel");
const commandes = document.querySelector(".carrousel__commandes");
const etat = document.querySelector(".carrousel__etat");

if (carrousel && commandes && etat && carrousel.children.length > 1) {
  const cartes = carrousel.querySelectorAll(".carrousel__item");
  const boutons = commandes.querySelectorAll(".carrousel__bouton");

  // Distance entre deux cartes (largeur d'une carte + l'espace entre elles),
  // mesurée avec getBoundingClientRect() comme dans le cours
  const pas = () =>
    cartes[1].getBoundingClientRect().left - cartes[0].getBoundingClientRect().left;

  // Numéro de la carte visible (0, 1 ou 2), d'après la position du défilement
  const carteVisible = () => Math.round(carrousel.scrollLeft / pas());

  // Texte « Sortie n sur 3 » et boutons effacés au début et à la fin
  const mettreAJour = () => {
    const numero = carteVisible();
    etat.textContent = `Sortie ${numero + 1} sur ${cartes.length}`;
    boutons.forEach((bouton) => {
      const direction = Number(bouton.dataset.direction);
      const bloque =
        (direction < 0 && numero === 0) ||
        (direction > 0 && numero === cartes.length - 1);
      bouton.setAttribute("aria-disabled", bloque);
    });
  };

  // Un clic sur un bouton fait défiler d'une carte (douceur gérée en CSS)
  commandes.addEventListener("click", (evt) => {
    const bouton = evt.target.closest(".carrousel__bouton");
    if (!bouton || bouton.getAttribute("aria-disabled") === "true") return;
    const cible = carteVisible() + Number(bouton.dataset.direction);
    carrousel.scrollTo({ left: cible * pas() });
  });

  // Le texte suit aussi le défilement au doigt
  carrousel.addEventListener("scroll", mettreAJour);

  carrousel.classList.add("carrousel--actif");
  commandes.hidden = false;
  mettreAJour();
}

// *** LIGHTBOX (photo agrandie des fiches) ***
// Même principe qu'au TP 5 : un <dialog> ouvert avec showModal(),
// l'image à afficher en grand est donnée par l'attribut data-full-img (lu avec dataset).

const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector(".lightbox__image");
const lightboxLegende = document.querySelector(".lightbox__legende");
const lightboxEtat = document.querySelector(".lightbox__etat");

if (lightbox && lightboxImage && lightboxLegende && lightboxEtat) {
  const photos = [...document.querySelectorAll("img[data-full-img]")];
  let numero = 0;

  // Affiche la photo n° i (en boucle : après la dernière, on revient à la première)
  const afficher = (i) => {
    numero = (i + photos.length) % photos.length;
    const photo = photos[numero];
    lightboxImage.src = photo.dataset.fullImg;
    lightboxImage.alt = photo.alt;
    // La légende de la photo, si sa <figure> en a une
    const legende = photo.closest("figure")?.querySelector("figcaption");
    lightboxLegende.textContent = legende ? legende.textContent : "";
    lightboxLegende.hidden = !legende;
    // Le compteur « Photo 2 sur 3 », annoncé aux lecteurs d'écran (aria-live)
    lightboxEtat.textContent = `Photo ${numero + 1} sur ${photos.length}`;
  };

  // Un clic sur une photo de la fiche l'ouvre en grand, par-dessus la page
  document.body.addEventListener("click", (evt) => {
    if (!evt.target.matches("[data-full-img]")) return;
    afficher(photos.indexOf(evt.target));
    lightbox.showModal();
  });

  // Au clavier : chaque photo devient atteignable avec Tab et s'ouvre avec Entrée ou Espace
  // (au TP 5, on ne pouvait l'ouvrir qu'à la souris ou au doigt)
  photos.forEach((photo) => {
    photo.tabIndex = 0;
    photo.setAttribute("role", "button");
  });
  document.body.addEventListener("keydown", (evt) => {
    if (!evt.target.matches("[data-full-img]") || !["Enter", " "].includes(evt.key)) return;
    evt.preventDefault(); // Espace ne fait pas défiler la page
    afficher(photos.indexOf(evt.target));
    lightbox.showModal();
  });

  // Les boutons : photo précédente / suivante, ou fermer
  lightbox.addEventListener("click", (evt) => {
    const bouton = evt.target.closest("button");
    if (bouton?.classList.contains("lightbox__fermer")) lightbox.close();
    else if (bouton) afficher(numero + Number(bouton.dataset.direction));
    // Un clic sur le fond, autour de la photo, referme aussi (comme au TP 5)
    else if (evt.target === lightbox) lightbox.close();
  });
}
