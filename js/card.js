export function renderCard(producto, index, rutaImg = "./img/") {
    return `
        <div class="card" data-index="${index}" data-id="${producto.id}">
            <img src="${rutaImg}${producto.img}" alt="${producto.title}">
            <h3>${producto.title}</h3>
            <p>${producto.desc}</p>
            <span class="price">$${producto.price}</span>

            <div class="qty">
                <button class="minus">-</button>
                <span class="count">1</span>
                <button class="plus">+</button>
                <button class="buy">Comprar</button>
            </div>
        </div>
    `;
}