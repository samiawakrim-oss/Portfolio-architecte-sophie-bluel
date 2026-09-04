const photoInput = document.getElementById("photo-input");
const preview = document.getElementById("preview");
const titleInput = document.getElementById("title-input");
const categorySelect = document.getElementById("category-select");
const validerBtn = document.getElementById("valider-btn");
const addForm = document.getElementById("add-form");
const addError = document.getElementById("add-error");


// Remplir les catégories depuis l'API
async function loadCategories() {
    const res = await fetch(`${api}/categories`);
    const cats = await res.json();

    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.innerText = "Sélectionnez une catégorie";
    defaultOption.selected = true;
    defaultOption.disabled = true;
    categorySelect.appendChild(defaultOption);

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
    const hasTitle = titleInput.value.trim() !== ""; // le titre est pas vide?.trim() enlève les espaces
    const hasCategory = categorySelect.value !== ""; // la catégorie est pas vide?

    if (hasPhoto && hasTitle && hasCategory) { // si les 3 sont remplis

        validerBtn.classList.add("active"); // on met le bouton en vert
        validerBtn.disabled = false; // on le rend cliquable

    } else { // sinon il manque quelque chose

        validerBtn.classList.remove("active"); // on enlève le vert, il redevient gris
        validerBtn.disabled = true; // on le bloque, on ne peut pas cliquer
    }
}


// et on oublie pas de le brancher sur les 3 champs :
titleInput.addEventListener("input", checkForm); // quand on tape le titre -> on vérifie
categorySelect.addEventListener("change", checkForm); // quand on change de catégorie -> on vérifie


addForm.addEventListener("submit", async (e) => {

    e.preventDefault(); // on bloque le rechargement de la page

    addError.innerText = "";

    // 1. On prépare l'enveloppe
    const formData = new FormData();

    formData.append("image", photoInput.files[0]); // le fichier
    formData.append("title", titleInput.value); // le titre
    formData.append("category", categorySelect.value); // l'id de la catégorie

    // 2. On récupère le token de connexion
    const token = localStorage.getItem("token");

    // 3. On envoie à l'API
    const response = await fetch(`${api}/works`, {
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
        checkForm();

        preview.style.display = "none"; // cache l'aperçu

        // on remontre l'icone + bouton + texte 4mo max
        document.querySelector(".upload-zone i").style.display = "block";
        document.querySelector(".upload-zone label").style.display = "block";
        document.querySelector(".upload-zone p").style.display = "block";

        // 4. on ferme et on recharge
        document.getElementById("modal").classList.remove("active");

        getWorks().then((works) => {
        displayWorks(works);
        displayModalGallery(works);
}); // Récupère les travaux mis à jour puis actualise les deux galeries

    } else {

        addError.innerText = "Erreur lors de l'ajout de la photo.";
    }
});