const api = "http://localhost:5678/api";

const token = localStorage.getItem("token"); // Va chercher dans le stockage du navigateur la valeur qui porte le nom token

const loginLink = document.querySelector("nav a");

if (token) {
    console.log("Utilisateur connecté");
    loginLink.innerText = "Logout";

    const editMode = document.createElement("div");
    editMode.innerText = "Mode édition";
    editMode.classList.add("edit-mode");
    document.body.prepend(editMode);

    const filters = document.querySelector(".filters");
    filters.style.display = "none";

} else {
    loginLink.innerText = "Login";
}


// On récupère les éléments du HTML
const gallery = document.querySelector(".gallery");
const filtersContainer = document.querySelector(".filters");

let allWorks = []; // On garde tous les travaux ici pour filtrer après


async function getWorks() { // Récupère tous les travaux depuis l'API
    const reponse = await fetch(`${api}/works`);
    allWorks = await reponse.json();
    displayWorks(allWorks);
}


async function deleteWork(id) { // Supprime un travail grâce à son identifiant

    console.log("Tentative de suppression du travail :", id);

    const response = await fetch(`${api}/works/${id}`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    console.log("Statut de la réponse :", response.status);

    if (response.ok) {
        console.log(`Travail avec l'ID ${id} supprimé`);

        // Supprime le travail du tableau allWorks
        allWorks = allWorks.filter(work => work.id !== id);

        // Met à jour l'affichage de la galerie
        displayWorks(allWorks);

    } else {
        console.log("Erreur lors de la suppression :", response.status);
    }
}


function displayWorks(travaux) { // Affiche les travaux dans la galerie

    gallery.innerHTML = "";

    for (let travail of travaux) {

        const figure = document.createElement("figure");

        // Crée le bouton de suppression
        const deleteButton = document.createElement("button");
        deleteButton.innerText = "Supprimer";

        // Écoute le clic sur le bouton de suppression
        deleteButton.addEventListener("click", () => {
            deleteWork(travail.id);
        });

        const img = document.createElement("img");
        img.src = travail.imageUrl;
        img.alt = travail.title;

        const figcaption = document.createElement("figcaption");
        figcaption.innerText = travail.title;

        figure.appendChild(img);
        figure.appendChild(deleteButton);
        figure.appendChild(figcaption);

        gallery.appendChild(figure);
    }
}


async function getCategories() { // Récupère les catégories et crée les boutons de filtre

    const reponse = await fetch(`${api}/categories`);
    const categories = await reponse.json();

    const btnTous = document.createElement("button");
    btnTous.classList.add("active");
    btnTous.innerText = "Tous";

    btnTous.addEventListener("click", () => {

        document.querySelectorAll(".filters button").forEach(b => b.classList.remove("active"));

        btnTous.classList.add("active");

        displayWorks(allWorks);
    });

    filtersContainer.appendChild(btnTous);


    for (let cat of categories) {

        const btn = document.createElement("button");

        btn.innerText = cat.name;

        btn.addEventListener("click", () => {

            document.querySelectorAll(".filters button").forEach(b => b.classList.remove("active"));

            btn.classList.add("active");

            const filtered = allWorks.filter(work => work.categoryId === cat.id);

            displayWorks(filtered);
        });

        filtersContainer.appendChild(btn);
    }
}


getWorks();
getCategories();