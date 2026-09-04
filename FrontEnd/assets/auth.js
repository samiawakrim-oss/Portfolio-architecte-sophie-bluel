const api = "http://localhost:5678/api";

const token = localStorage.getItem("token"); // cherche dans le stockage du navigateur la valeur qui porte le nom token

const loginLink = document.querySelector(".login-link"); // lien Login dans le menu

const modifierBtn = document.querySelector(".js-modal"); // le bouton modifier dans h2


if (token) {

    console.log("Utilisateur connecté");

    loginLink.innerText = "logout";

    loginLink.href = "#";


    loginLink.addEventListener("click", () => {

        localStorage.removeItem("token"); // supprime le token du navigateur

        window.location.href = "index.html"; // recharge la page
    });


    const editMode = document.createElement("div");

    editMode.classList.add("edit-mode");

    editMode.innerHTML = `
        <i class="fa-regular fa-pen-to-square"></i>
        <span>Mode édition</span>
    `;


    document.body.prepend(editMode);


    const filters = document.querySelector(".filters");

    filters.style.display = "none";

    modifierBtn.style.display = "inline"; // on montre modifier si connecté


} else {

    loginLink.innerText = "Login";

    modifierBtn.style.display = "none"; // on cache si pas connecté
}