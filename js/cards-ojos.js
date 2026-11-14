import { renderCard } from "./card.js";

const container = document.getElementById("cards");

fetch("../data/products.json")
    .then(response => response.json())
    .then(products => {
        const ojos = products.filter(producto => producto.categoria === "ojos");

        container.innerHTML = ojos
            .map((p, i) => renderCard(p, i, "../img/"))
            .join("");
    });