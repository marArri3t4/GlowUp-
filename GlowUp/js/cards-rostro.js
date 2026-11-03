import { renderCard } from "./card.js";

const container = document.getElementById("cards");

const rostro = [
    {
        title: "Base Líquida",
        desc: "Cobertura suave y natural",
        price: 80000,
        img: "../img/Base.webp"
    }
];

container.innerHTML = rostro.map((p, i) => renderCard(p, i)).join("");
