const container = document.getElementById("carrito");

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function mostrarCarrito() {
    if (carrito.length === 0) {
        container.innerHTML = "<p>El carrito está vacío</p>";
        return;
    }

    container.innerHTML = carrito.map(producto => `
        <div class="card">
            <img src="${producto.img}" alt="${producto.title}">
            <h3>${producto.title}</h3>
            <p>${producto.desc}</p>
            <p>Precio: $${producto.price}</p>
            <p>Cantidad: ${producto.cantidad}</p>
            <p>Subtotal: $${producto.price * producto.cantidad}</p>

            <button class="eliminar" data-id="${producto.id}">
                Eliminar
            </button>
        </div>
    `).join("");

    const total = carrito.reduce(
        (acumulador, producto) =>
            acumulador + producto.price * producto.cantidad,
        0
    );

    container.innerHTML += `
        <h2>Total: $${total}</h2>
        <button id="finalizarCompra">Finalizar compra</button>
    `;
}

mostrarCarrito();

container.addEventListener("click", (e) => {
    if (e.target.classList.contains("eliminar")) {
        const id = parseInt(e.target.dataset.id);

        carrito = carrito.filter(producto => producto.id !== id);

        localStorage.setItem("carrito", JSON.stringify(carrito));

        mostrarCarrito();
    }

    if (e.target.id === "finalizarCompra") {
        alert("¡Compra realizada con éxito!");

        localStorage.removeItem("carrito");

        window.location.href = "../index.html";
    }
});