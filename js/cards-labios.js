import { renderCard } from "./card.js";

const container = document.getElementById("cards");

fetch("../data/products.json")
    .then(response => response.json())
    .then(products => {
        const labios = products.filter(producto => producto.categoria === "labios");

        container.innerHTML = labios
            .map((p, i) => renderCard(p, i, "../img/"))
            .join("");
    });