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
