const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", (e) => {
        e.preventDefault();

        sessionStorage.removeItem("usuarioLogueado");

        if (window.location.pathname.includes("/pages/")) {
            window.location.href = "login.html";
        } else {
            window.location.href = "./pages/login.html";
        }
    });
}