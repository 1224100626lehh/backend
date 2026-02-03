console.log("Hola desde backend!");
const os = require('os');

console.log("=== Información del Sistema ===");

// 1. Sistema Operativo
console.log(`Sistema Operativo: ${os.type()} ${os.release()} (${os.platform()})`);

// 2. Arquitectura de la CPU
console.log(`Arquitectura: ${os.arch()}`);

// 3. Memoria RAM (convertida a GB para que sea legible)
const totalRAM = (os.totalmem() / 1024 / 1024 / 1024).toFixed(2);
const freeRAM = (os.freemem() / 1024 / 1024 / 1024).toFixed(2);
console.log(`Memoria RAM: ${freeRAM} GB libres de ${totalRAM} GB totales`);

// 4. Información del Procesador (Modelo)
console.log(`Procesador: ${os.cpus()[0].model}`);

// 5. Tiempo de actividad (Uptime)
const uptimeHoras = (os.uptime() / 3600).toFixed(2);
console.log(`Tiempo encendido: ${uptimeHoras} horas`);

// 6. Directorio del usuario actual (Bonus)
console.log(`Directorio del usuario: ${os.homedir()}`);