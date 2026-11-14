import { renderCard } from "./card.js";

const container = document.getElementById("cards");

fetch("./data/products.json")
    .then(response => response.json())
    .then(products => {
        container.innerHTML = products.map((p, i) => renderCard(p, i)).join("");
    });