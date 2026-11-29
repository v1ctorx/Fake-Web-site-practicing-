const page = document.querySelector("body");
const button = document.querySelector("#buttonBtn");

button.addEventListener("click", function () {
    page.classList.toggle("light-mode");
});


const buttond = document.querySelector("#carsButton");
const carsSection = document.querySelector("#cars");

buttond.addEventListener("click", function () {
    carsSection.scrollIntoView({
        behavior: "smooth"
    });
});


const buttonmovie = document.querySelector("#movieButton");
const movieSection = document.querySelector("#documentary");

buttonmovie.addEventListener("click", function () {
    movieSection.scrollIntoView({
        behavior: "smooth"
    });
});


// Parte do back-end
fetch("https://fake-web-site-practicing.onrender.com/cars")
    .then((response) => {
        return response.json();
    })
    .then((cars) => {

        console.log(cars);

        const container = document.querySelector("#card-container");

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
                window.location.href = "pagecars.html";
            });

            content.appendChild(title);
            content.appendChild(description);
            content.appendChild(readMore);

            card.appendChild(image);
            card.appendChild(content);

            container.appendChild(card);
        });
    });