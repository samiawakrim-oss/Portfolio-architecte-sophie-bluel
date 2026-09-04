const modal = document.getElementById("modal"); // la grande boite noire
const closeModal = document.getElementById("close-modal"); // la croix X
const openAddBtn = document.getElementById("open-add"); // bouton vert "Ajouter une photo"
const backBtn = document.getElementById("back-btn"); // flèche retour ←
const modalAdd = document.getElementById("modal-add"); // Vue 2
const modalGallery = document.getElementById("modal-gallery"); // Vue 1
const galleryTitle = document.querySelector(".modal-content > h3"); // uniquement le h3 qui est directement dans .modal-content.
const modalHr = document.querySelector(".modal-content hr");


function deleteWork(id) { // Supprime un travail grâce à son identifiant

    const confirmation = confirm("Voulez-vous supprimer ce projet ?");
    if (!confirmation) return;

    console.log("Tentative de suppression du travail :", id);

    fetch(`${api}/works/${id}`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
    .then(response => {
        console.log("Statut de la réponse :", response.status);

        if (response.ok) {
            console.log(`Travail avec l'ID ${id} supprimé`);

            allWorks = allWorks.filter(work => work.id !== id); // Supprime le travail du tableau allWorks

            displayWorks(allWorks); // Met à jour l'affichage de la galerie
            displayModalGallery(allWorks); // on met à jour aussi la modale

        } else {
            alert("Erreur lors de la suppression du projet.");
        }
    });
}


function displayModalGallery(travaux) { // affiche dans la modale
    modalGallery.innerHTML = ""; // on vide avant

    for (let travail of travaux) {

        const figure = document.createElement("figure"); // une carte

        const img = document.createElement("img"); // l'image
        img.src = travail.imageUrl;

        const trash = document.createElement("button"); // bouton supprimer
        trash.innerHTML = '<i class="fa-solid fa-trash-can"></i>'; // icône poubelle

        trash.addEventListener("click", () => deleteWork(travail.id)); // supprime

        figure.appendChild(img);
        figure.appendChild(trash);
        modalGallery.appendChild(figure);
    }
}


function showGalleryView() { // Vue 1 : on montre la galerie
    modalAdd.style.display = "none"; // cache le formulaire
    galleryTitle.style.display = "block"; // montre le titre Galerie photo
    modalGallery.style.display = "grid"; // montre la grille 5 colonnes
    openAddBtn.style.display = "block"; // montre le bouton vert
    modalHr.style.display = "block"; // montre la barre
}


function showAddView() { // Vue 2 : on montre le formulaire d'ajout
    modalGallery.style.display = "none"; // cache la grille
    openAddBtn.style.display = "none"; // cache le bouton vert
    modalHr.style.display = "none"; // cache la barre
    galleryTitle.style.display = "none"; // cache le titre Galerie photo
    modalAdd.style.display = "block"; // montre le formulaire Ajout photo
}


openAddBtn.addEventListener("click", showAddView); // clic sur vert -> va en Vue 2

backBtn.addEventListener("click", showGalleryView); // clic sur ← -> revient en Vue 1


modifierBtn.addEventListener("click", (e) => {

    e.preventDefault(); // bloque le lien
    displayModalGallery(allWorks);
    showGalleryView(); // on s'assure qu'on est bien en Vue 1 au départ

    modal.classList.add("active"); // ouvre la modale
});


closeModal.addEventListener("click", () => {
    showGalleryView(); // remet en Vue 1 pour la prochaine fois
    modal.classList.remove("active"); // ferme la modale
});


modal.addEventListener("click", (e) => {
    if (e.target === modal) { // si on clique dehors de la modale, on ferme
        showGalleryView(); // remet en Vue 1
        modal.classList.remove("active"); // ferme la modale
    }
});