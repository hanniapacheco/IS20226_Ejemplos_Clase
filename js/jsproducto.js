// componente mejorado

const productos = [
    { nombre: "Tamarindos", precio: 20, img: "https://i.blogs.es/fd7a99/dap-1---2023-04-13t122158.946/450_1000.jpg" },
    { nombre: "Gomitas enchiladas", precio: 20, img: "https://lagranbodega.vteximg.com.br/arquivos/ids/299058-1000-1000/999241.jpg?v=638471645685430000" },
    
];

const contenedor = document.getElementById("contenedor");

productos.forEach(prod => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
        <img src="${prod.img}" alt="${prod.nombre}">
        <h3>${prod.nombre}</h3>
        <p>$${prod.precio}</p>
        <button>Agregar</button>
    `;

    contenedor.appendChild(card);
});