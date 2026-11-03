import { renderCard } from "./card.js";

const container = document.getElementById("cards");

const brochas = [
    {
        title: "Brocha Para Blush",
        desc: "Brocha de alta calidad",
        price: 25000,
        img: "../img/Brocha.webp"
    }
];

container.innerHTML = brochas.map((p, i) => renderCard(p, i)).join("");
