let carrito = [];

const agregar = (nombre, precio) => {
    carrito.push({ nombre, precio });
    console.log(`🛒 Agregado: ${nombre}`);
};

const quitar = (nombre) => {
    carrito = carrito.filter(item => item.nombre !== nombre);
    console.log(`🗑️ Eliminado: ${nombre}. Items restantes: ${carrito.length}`);
};

const total = () => {
    const suma = carrito.reduce((acc, item) => acc + item.precio, 0);
    console.log(`💰 Total a pagar: $${suma}`);
};

// Ejecución de prueba
agregar("Mouse", 25000);
agregar("Teclado", 50000);
quitar("Mouse");
total();