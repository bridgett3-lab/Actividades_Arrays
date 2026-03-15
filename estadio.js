const estadio = { capacidad: 5, vendidas: 3 };

const vender = (cantidad) => {
    if (estadio.vendidas + cantidad > estadio.capacidad) return console.log("🚫 Agotado");
    estadio.vendidas += cantidad;
    console.log(`🎫 Vendidas: ${cantidad}. Quedan: ${estadio.capacidad - estadio.vendidas}`);
};

// Ejecución de prueba
vender(2);
vender(1);