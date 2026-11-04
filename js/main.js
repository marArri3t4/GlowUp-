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
});
