const logged = localStorage.getItem("logged");

const isPublicPage =
    window.location.pathname.includes("login.html") ||
    window.location.pathname.includes("registro.html");

if (!isPublicPage && logged !== "true") {

    if (window.location.pathname.includes("/pages/")) {
        window.location.href = "login.html";
    } else {
        window.location.href = "./pages/login.html";
    }
}
