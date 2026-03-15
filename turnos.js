let cola = ["T-01", "T-02", "T-03"];

const atender = () => {
    const turno = cola.shift();
    console.log(turno ? `🔔 Atendiendo: ${turno}` : "📭 No hay más turnos");
};

// Ejecución de prueba
atender();
atender();