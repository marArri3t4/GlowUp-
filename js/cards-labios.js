import { renderCard } from "./card.js";

const container = document.getElementById("cards");

const labios = [
    {
        title: "Gloss Maybelline",
        desc: "Brillo y suavidad",
        price: 35000,
        img: "../img/Gloss.webp"
    }
];

container.innerHTML = labios.map((p, i) => renderCard(p, i)).join("");
