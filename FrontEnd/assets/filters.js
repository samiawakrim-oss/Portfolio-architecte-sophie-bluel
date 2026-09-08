const filtersContainer = document.querySelector(".filters");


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


            const filtered = allWorks.filter(work => work.categoryId === cat.id); // Filtre les travaux par catégorie

            displayWorks(filtered); // réaffiche uniquement les travaux filtrés
        });      


        filtersContainer.appendChild(btn);
    }
}


getCategories();