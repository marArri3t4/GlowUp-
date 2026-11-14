import { renderCard } from "./card.js";

const container = document.getElementById("cards");

fetch("../data/products.json")
    .then(response => response.json())
    .then(products => {
        const brochas = products.filter(producto => producto.categoria === "brochas");

        container.innerHTML = brochas
            .map((p, i) => renderCard(p, i, "../img/"))
            .join("");
    });