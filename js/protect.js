const usuarioLogueado = sessionStorage.getItem("usuarioLogueado");

const isPublicPage =
    window.location.pathname.includes("login.html") ||
    window.location.pathname.includes("registro.html");

if (!isPublicPage && !usuarioLogueado) {
    if (window.location.pathname.includes("/pages/")) {
        window.location.href = "login.html";
    } else {
        window.location.href = "./pages/login.html";
    }
}