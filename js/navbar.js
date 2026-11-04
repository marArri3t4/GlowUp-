import { pages } from "./pages.js";

export function renderNavbar() {
    const navbar = document.getElementById("navbar");
    if (!navbar) return;

    if (navbar.dataset.rendered === "true") return;

    const inPagesFolder = window.location.pathname.includes("/pages/");
    const logoPath = inPagesFolder ? "../img/logo.png" : "./img/logo.png";
    const homePath = inPagesFolder ? "../index.html" : "./index.html";

    navbar.innerHTML = `
        <nav class="navbar">
            <a href="${homePath}" class="logo">
                <img src="${logoPath}" alt="Home" class="nav-logo">
            </a>

            <div class="links">
                ${pages.map(p => `<a href="${p.url}">${p.title}</a>`).join("")}
                <a id="logoutBtn" href="#">Logout</a>
            </div>
        </nav>
    `;

    navbar.dataset.rendered = "true";
}
