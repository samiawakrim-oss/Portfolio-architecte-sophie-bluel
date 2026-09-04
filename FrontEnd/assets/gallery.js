// On récupère les éléments du HTML

const gallery = document.querySelector(".gallery");

let allWorks = []; // On garde tous les travaux ici pour filtrer après


async function getWorks() { // Récupère tous les travaux depuis l'API

    const reponse = await fetch(`${api}/works`);

    allWorks = await reponse.json();

    return allWorks;
}


function displayWorks(travaux) { // Affiche les travaux sur la page d'accueil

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


// On récupère les travaux puis on les affiche

getWorks().then((works) => {

    displayWorks(works);

});