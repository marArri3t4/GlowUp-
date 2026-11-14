const form = document.getElementById("loginForm");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("user").value.trim().toLowerCase();
    const pass = document.getElementById("pass").value;

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const usuarioEncontrado = users.find(u => u.email === email && u.pass === pass);

    if (usuarioEncontrado) {
        sessionStorage.setItem("usuarioLogueado", JSON.stringify(usuarioEncontrado));
        window.location.href = "../index.html";
    } else {
        alert("Usuario o contraseña incorrectos");
    }
});