console.log("Registro de Calificaciones - Iniciando");

const readline = require("readline-sync");

function pedirNumero(promptText) {
    while (true) {
        const resp = readline.question(promptText);
        const num = Number(resp);
        if (!Number.isNaN(num)) return num;
        console.log("Entrada no valida. Por favor escribe un numero.");
    }
}

const numAlumnos = Math.max(0, parseInt(pedirNumero("Cuantos alumnos son? ")));
if (numAlumnos === 0) {
    console.log("No hay alumnos. Saliendo.");
    process.exit(0);
}

const alumnos = [];
for (let i = 0; i < numAlumnos; i++) {
    console.log(`\n-- Alumno ${i + 1} --`);
    const nombre = readline.question("Nombre: ");
    const c1 = pedirNumero("Corte I: ");
    const c2 = pedirNumero("Corte II: ");
    const c3 = pedirNumero("Corte III: ");

    const promedio = (c1 + c2 + c3) / 3;
    const aprobado = promedio >= 70 ? "Aprobado" : "Reprobado";
    alumnos.push({ nombre, c1, c2, c3, promedio, aprobado });
}

const suma = alumnos.reduce((acc, a) => acc + a.promedio, 0);
const promedioGeneral = suma / alumnos.length;

console.log("\n=== Resultados ===");
alumnos.forEach(a => {
    console.log(`${a.nombre}: ${a.promedio.toFixed(2)} (${a.aprobado})`);
});
console.log(`Promedio general del grupo: ${promedioGeneral.toFixed(2)}`);
console.log("Registro de Calificaciones - Finalizado");