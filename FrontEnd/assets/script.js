const api = "http://localhost:5678/api";

const token = localStorage.getItem("token"); // cherche dans le stockage du navigateur la valeur qui porte le nom token

const loginLink = document.querySelector("nav a");

const modifierBtn = document.querySelector(".js-modal"); // le bouton modifier dans h2

if (token) {
    console.log("Utilisateur connecté");
    loginLink.innerText = "Logout";
    loginLink.href = "#";
    loginLink.addEventListener("click", () => {
        localStorage.removeItem("token"); // supprime le token du navigateur
        window.location.href = "index.html"; // recharge la page
    });

    const editMode = document.createElement("div");
    editMode.innerText = "Mode édition";
    editMode.classList.add("edit-mode");
    document.body.prepend(editMode);

    const filters = document.querySelector(".filters");
    filters.style.display = "none";

    modifierBtn.style.display = "inline"; // on montre modifier si connecté

} else {
    loginLink.innerText = "Login";
    modifierBtn.style.display = "none"; // on cache si pas connecté
}

// On récupère les éléments du HTML
const gallery = document.querySelector(".gallery");
const filtersContainer = document.querySelector(".filters");

let allWorks = []; // On garde tous les travaux ici pour filtrer après


async function getWorks() { // Récupère tous les travaux depuis l'API
    const reponse = await fetch(`${api}/works`);
    allWorks = await reponse.json();
    displayWorks(allWorks);
    displayModalGallery(allWorks); // on affiche aussi dans la modale
}


async function deleteWork(id) { // Supprime un travail grâce à son identifiant

    const confirmation = confirm("Voulez-vous supprimer ce projet ?");
    if (!confirmation) return;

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

        allWorks = allWorks.filter(work => work.id !== id); // Supprime le travail du tableau allWorks

        displayWorks(allWorks); // Met à jour l'affichage de la galerie
        displayModalGallery(allWorks); // on met à jour aussi la modale

    } else {
    alert("Erreur lors de la suppression du projet.");
    }
}


function displayWorks(travaux) { // affiche sur la page d'accueil, SANS bouton
  gallery.innerHTML = "";
  for (let travail of travaux) {

    const figure = document.createElement("figure");
    const img = document.createElement("img");
    img.src = travail.imageUrl;
    img.alt = travail.title;
    
    const figcaption = document.createElement("figcaption");
    figcaption.innerText = travail.title;
    figure.appendChild(img);
    figure.appendChild(figcaption);
    gallery.appendChild(figure);
  }
}

function displayModalGallery(travaux) { // affiche dans la modale
    const modalGallery = document.getElementById("modal-gallery"); // on vise la modale
    modalGallery.innerHTML = ""; // on vide avant
    
    for (let travail of travaux) {
    const figure = document.createElement("figure"); // une carte
    const img = document.createElement("img"); // l'image
    img.src = travail.imageUrl;

    const trash = document.createElement("button"); // bouton supprimer
    trash.innerText = "🗑️"; // icône poubelle
    trash.addEventListener("click", () => deleteWork(travail.id)); // supprime

    figure.appendChild(img);
    figure.appendChild(trash);
    modalGallery.appendChild(figure);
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

const modal = document.getElementById("modal"); // la grande boite noire
const closeModal = document.getElementById("close-modal"); // la croix X
const openAddBtn = document.getElementById("open-add"); // bouton vert "Ajouter une photo"
const backBtn = document.getElementById("back-btn"); // flèche retour ←
const modalAdd = document.getElementById("modal-add"); // Vue 2 
const modalGallery = document.getElementById("modal-gallery"); // Vue 1 
const galleryTitle = document.querySelector(".modal-content > h3"); // uniquement le h3 qui est directement dans .modal-content. 
const modalHr = document.querySelector(".modal-content hr"); 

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
 

const photoInput = document.getElementById("photo-input");
const preview = document.getElementById("preview");
const titleInput = document.getElementById("title-input");
const categorySelect = document.getElementById("category-select");
const validerBtn = document.getElementById("valider-btn");

// Remplir les catégories depuis l'API
async function loadCategories() {
  const res = await fetch("http://localhost:5678/api/categories");
  const cats = await res.json();
  cats.forEach(cat => {
    const option = document.createElement("option");
    option.value = cat.id; // l'id que l'API veut  1, 2, 3
    option.innerText = cat.name; // le nom qu'on voit  "Objets", "Appartements"...
    categorySelect.appendChild(option);
  });
}
loadCategories();

// Voir l'aperçu quand on choisit un fichier
photoInput.addEventListener("change", () => {
  const file = photoInput.files[0];
  if (!file) return; // Si tu cliques Annuler, on arrête tout, on ne plante pas

  const allowedTypes = ["image/jpeg", "image/png"];
  if (!allowedTypes.includes(file.type)) { // Vérif format
    alert("Format accepté : JPG ou PNG");
    photoInput.value = ""; // on vide l'input pour pouvoir re-choisir
    return; // on arrête, on n'affiche pas l'aperçu
  }

  if (file.size > 4 * 1024 * 1024) { // Vérif 4Mo max 
    alert("L'image doit faire moins de 4 Mo");
    photoInput.value = "";
    return;
  }

  preview.src = URL.createObjectURL(file);
  preview.style.display = "block";
  document.querySelector(".upload-zone i").style.display = "none"; // Cacher l'icône
  document.querySelector(".upload-zone label").style.display = "none"; // Cacher le bouton
  document.querySelector(".upload-zone p").style.display = "none"; // Cacher le texte 4mo max
  checkForm();
});

// Activer le bouton Valider seulement si tout est rempli
function checkForm() { // on vérifie si on peut activer le bouton Valider
    const hasPhoto = photoInput.files[0]; // photo ? (true / false)
    const hasTitle = titleInput.value.trim()!== ""; // le titre est pas vide?.trim() enlève les espaces
    const hasCategory = categorySelect.value!== ""; // la catégorie est pas vide?

    if (hasPhoto && hasTitle && hasCategory) { // si les 3 sont remplis
        validerBtn.classList.add("active"); // on met le bouton en vert 
        validerBtn.disabled = false; // on le rend cliquable
    } else { // sinon il manque quelque chose
        validerBtn.classList.remove("active"); // on enlève le vert, il redevient gris
        validerBtn.disabled = true; // on le bloque, on ne peut plus cliquer
    }
}

// et on oublie pas de le brancher sur les 3 champs :
photoInput.addEventListener("change", checkForm); // quand on choisit une photo -> on vérifie
titleInput.addEventListener("input", checkForm); // quand on tape le titre -> on vérifie
categorySelect.addEventListener("change", checkForm); // quand on change de catégorie -> on vérifie


const addForm = document.getElementById("add-form");

addForm.addEventListener("submit", async (e) => {
  e.preventDefault(); // on bloque le rechargement de la page

  // 1. On prépare l'enveloppe
  const formData = new FormData();
  formData.append("image", photoInput.files[0]); // le fichier
  formData.append("title", titleInput.value); // le titre
  formData.append("category", categorySelect.value); // l'id de la catégorie

  // 2. On récupère le token de connexion
  const token = localStorage.getItem("token");

  // 3. On envoie à l'API
  const response = await fetch("http://localhost:5678/api/works", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${token}` // preuve qu'on est connectée
      // pas de Content-Type, le navigateur le met tout seul pour FormData
    },
    body: formData
  });

  const data = await response.json();
  console.log(data);
  if (response.ok) {
    alert("Photo ajoutée!");

    addForm.reset(); // vide Titre et Catégorie
    checkForm(); // 
    preview.style.display = "none"; // cache l'aperçu

    // on remontre l'icone + bouton + texte 4mo max
    document.querySelector(".upload-zone i").style.display = "block";
    document.querySelector(".upload-zone label").style.display = "block";
    document.querySelector(".upload-zone p").style.display = "block";

    // 4. on ferme et on recharge
    document.getElementById("modal").classList.remove("active");
    getWorks(); // la fonction qui recharge la galerie

  } else {
    alert("Erreur lors de l'ajout");
  }
});

getWorks();
getCategories();