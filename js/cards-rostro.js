import { renderCard } from "./card.js";

const container = document.getElementById("cards");

fetch("../data/products.json")
    .then(response => response.json())
    .then(products => {
        const rostro = products.filter(producto => producto.categoria === "rostro");

        container.innerHTML = rostro
            .map((p, i) => renderCard(p, i, "../img/"))
            .join("");
    });