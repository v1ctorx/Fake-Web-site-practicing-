// TEMA CLARO / ESCURO (existe em todas as páginas)
const page = document.querySelector("body");
const button = document.querySelector("#buttonBtn");

if (button) {
    button.addEventListener("click", function () {
        page.classList.toggle("light-mode");
    });
}

// BOTÕES DO HERO (existem só no index.html)
const buttond = document.querySelector("#carsButton");
const carsSection = document.querySelector("#cars");

if (buttond && carsSection) {
    buttond.addEventListener("click", function () {
        carsSection.scrollIntoView({ behavior: "smooth" });
    });
}

const buttonmovie = document.querySelector("#movieButton");
const movieSection = document.querySelector("#documentary");

if (buttonmovie && movieSection) {
    buttonmovie.addEventListener("click", function () {
        movieSection.scrollIntoView({ behavior: "smooth" });
    });
}

// LINK DE CADA CARRO -> SUA PÁGINA
// Procura palavras-chave na marca + modelo que vem da API
const carPages = [
    { keywords: ["mr2"],                      page: "toyotamr2aw11.html" },
    { keywords: ["m4"],                       page: "bmwm4f82.html" },
    { keywords: ["supra"],                    page: "toyotasupramk4.html" },
    { keywords: ["skyline", "r34", "gt-r"],   page: "nissanskyline.html" },
    { keywords: ["rx-7", "rx7"],              page: "mazdarx.html" },
    { keywords: ["911", "porsche"],           page: "porsche911.html" }
];

function getCarPage(car) {
    const name = `${car.brand} ${car.model}`.toLowerCase();

    const match = carPages.find((item) =>
        item.keywords.some((word) => name.includes(word))
    );

    return match ? match.page : "index.html";
}

//CARDS DOS CARROS (só no index.html)
const container = document.querySelector("#card-container");

if (container) {

    // Loader enquanto carrega (o Render gratuito pode demorar a "acordar")
    const loader = document.createElement("div");
    loader.classList.add("cars-loader");
    loader.setAttribute("role", "status");
    loader.setAttribute("aria-label", "Loading cars...");
    container.appendChild(loader);

    fetch("https://fake-web-site-practicing.onrender.com/cars")
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            return response.json();
        })
        .then((cars) => {

            console.log(cars);
            loader.remove();

            cars.forEach((car) => {

                // Card com efeito de giro (flip-card)
                const card = document.createElement("div");
                card.classList.add("flip-card");
                card.tabIndex = 0; // permite "virar" o card ao tocar/focar no celular

                // Frente: foto do carro
                const image = document.createElement("img");
                image.classList.add("flip-card__image");
                image.src = car.image;
                image.alt = `${car.brand} ${car.model}`;

                // Verso: conteúdo que gira de baixo pra cima
                const content = document.createElement("div");
                content.classList.add("flip-card__content");

                const title = document.createElement("p");
                title.classList.add("flip-card__title");
                title.textContent = `${car.brand} ${car.model}`;

                const description = document.createElement("p");
                description.classList.add("flip-card__description");
                description.textContent = car.description;

                const readMore = document.createElement("button");
                readMore.textContent = "Read more";

                readMore.addEventListener("click", () => {
                    window.location.href = getCarPage(car);
                });

                content.appendChild(title);
                content.appendChild(description);
                content.appendChild(readMore);

                card.appendChild(image);
                card.appendChild(content);

                container.appendChild(card);
            });
        })
        .catch((error) => {
            console.error("Erro ao carregar os carros:", error);
            loader.remove();

            const message = document.createElement("p");
            message.classList.add("cars-message");
            message.textContent = "Could not load the cars. Please refresh the page in a few seconds.";
            container.appendChild(message);
        });
}