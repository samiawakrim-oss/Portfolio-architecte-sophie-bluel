const api = "http://localhost:5678/api";


// On récupère les éléments du formulaire

const form = document.getElementById("login-form");

const emailInput = document.getElementById("email");

const passwordInput = document.getElementById("password");

const errorMsg = document.getElementById("error");


form.addEventListener("submit", async (event) => {

    event.preventDefault(); // Empêche le rechargement automatique de la page


    const response = await fetch(`${api}/users/login`, { // Envoie les identifiants du formulaire à l'API

        method: "POST",

        headers: { "Content-Type": "application/json" }, // On indique que les données sont envoyées en JSON

        body: JSON.stringify({ // Conversion de l'objet JavaScript en JSON

            email: emailInput.value,

            password: passwordInput.value
        })
    });


    if (response.ok) {

        const data = await response.json();

        localStorage.setItem("token", data.token); // On enregistre le token dans le navigateur

        window.location.href = "index.html";

    } else {

        errorMsg.innerText = "Email ou mot de passe incorrect";
    }
});