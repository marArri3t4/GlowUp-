import { renderCard } from "./card.js";

const container = document.getElementById("cards");

const ojos = [
    {
        title: "Mascara de Pestañas",
        desc: "Define y da volumen",
        price: 30000,
        img: "../img/Rimel.webp"
    }
];

container.innerHTML = ojos.map((p, i) => renderCard(p, i)).join("");
