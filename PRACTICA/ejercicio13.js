/*Problema 13: Generador de Mensajes Personalizados*/

let nombre = "María";
let edad = 25;
let ciudad = "Barcelona";
let profesion = "Diseñadora";

let saludo = `¡Hola ${nombre}! Bienvenida al sistema.`;
let informacion = `${nombre} tiene ${edad} años, vive en ${ciudad} y es ${profesion}.`;
let jubilacion = `Te faltan ${65 - edad} años para jubilarte.`;

console.log(saludo);
console.log(informacion);
console.log(jubilacion);