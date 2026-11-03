import { renderCard } from "./card.js";
import { products } from "./products.js";

const container = document.getElementById("cards");
container.innerHTML = products.map((p, i) => renderCard(p, i)).join("");
