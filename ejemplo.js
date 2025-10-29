const estudiantes = ["Ana", "Luis", "Carlos", "Marta", "Sofía"];

const calificaciones = [9, 7, 10, 6, 8];


console.log("Lista de estudiantes y calificaciones:");
for (let i = 0; i < estudiantes.length; i++) {
console.log(estudiantes[i] + " tiene " + calificaciones[i] + " de calificación.");
}

let suma = 0;
for (let i = 0; i < calificaciones.length; i++) {
suma += calificaciones[i];
}
const promedio = suma / calificaciones.length;
console.log("El promedio del grupo es: " + promedio);

console.log("Estudiantes con calificación sobresaliente (>=8):");
for (let i = 0; i < estudiantes.length; i++) {
if (calificaciones[i] >= 8) {
console.log(estudiantes[i] + " con " + calificaciones[i]);
}
}