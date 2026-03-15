let cuenta = { titular: "User", saldo: 1000000 };

const atm = (tipo, valor) => {
    if (tipo === 'retiro' && valor > cuenta.saldo) return console.log("⚠️ Saldo insuficiente");
    
    cuenta.saldo += (tipo === 'consignar') ? valor : -valor;
    console.log(`✅ ${tipo.toUpperCase()} realizado. Saldo actual: $${cuenta.saldo}`);
};

// Ejecución de prueba
atm('consignar', 500000);
atm('retiro', 200000);