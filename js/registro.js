const form = document.getElementById("registroForm");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const apellido = document.getElementById("apellido").value;
    const email = document.getElementById("email").value.trim().toLowerCase();
    const pass = document.getElementById("pass").value;
    const fecha = document.getElementById("fecha").value;

    const usuario = { nombre, apellido, email, pass, fecha };

    let users = JSON.parse(localStorage.getItem("users")) || [];
    users.push(usuario);
    localStorage.setItem("users", JSON.stringify(users));

    window.location.href = "login.html";

});
