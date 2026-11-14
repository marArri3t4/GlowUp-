import { renderNavbar } from "./navbar.js";

renderNavbar();

await import("./logout.js");
await import("./protect.js");

document.addEventListener("click", (e) => {
    if (e.target.classList.contains("plus")) {
        const count = e.target.parentElement.querySelector(".count");
        count.textContent = parseInt(count.textContent) + 1;
    }

    if (e.target.classList.contains("minus")) {
        const count = e.target.parentElement.querySelector(".count");
        const valor = parseInt(count.textContent);

        if (valor > 1) {
            count.textContent = valor - 1;
        }
    }

    if (e.target.classList.contains("buy")) {
        const card = e.target.closest(".card");

        const id = parseInt(card.dataset.id);
        const title = card.querySelector("h3").textContent;
        const desc = card.querySelector("p").textContent;
        const price = parseInt(
            card.querySelector(".price").textContent.replace("$", "")
        );
        const cantidad = parseInt(
            card.querySelector(".count").textContent
        );
        const img = card.querySelector("img").src;

        const producto = {
            id,
            title,
            desc,
            price,
            cantidad,
            img
        };

        const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

        const productoExistente = carrito.find(p => p.id === id);

        if (productoExistente) {
            productoExistente.cantidad += cantidad;
        } else {
            carrito.push(producto);
        }

        localStorage.setItem("carrito", JSON.stringify(carrito));

        alert("Producto añadido al carrito");
    }
});