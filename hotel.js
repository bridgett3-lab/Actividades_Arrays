const habitaciones = [
    { id: 101, tipo: 'Estándar', precio: 150000, disponible: true },
    { id: 201, tipo: 'Suite', precio: 300000, disponible: true },
    { id: 301, tipo: 'Penthouse', precio: 600000, disponible: true }
];
let reservas = [];

const realizarReserva = (id, cliente, noches) => {
    const hab = habitaciones.find(h => h.id === id && h.disponible);
    if (!hab) return console.log("❌ Habitación no disponible");

    hab.disponible = false;
    const total = hab.precio * noches;
    reservas.push({ cliente, total });
    console.log(`✅ Reserva exitosa para ${cliente}. Total: $${total}`);
};

// Ejecución de prueba
realizarReserva(101, "Juan Perez", 2);
const ingresos = reservas.reduce((acc, r) => acc + r.total, 0);
console.log("Ingresos totales:", ingresos);