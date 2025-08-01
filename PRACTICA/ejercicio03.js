/*Problema 3: Generador de Números de Lotería*/


let aleatorio = Math.random()*50; // Genera un número aleatorio entre 0 y 50
console.log("Número aleatorio entre 0 y 50: " + aleatorio);     
let numero1 = Math.floor(Math.random() * 50) + 1;
let numero2 = Math.floor(Math.random() * 50) + 1;
let numero3 = Math.floor(Math.random() * 50) + 1;
let numero4 = Math.floor(Math.random() * 50) + 1;
let numero5 = Math.floor(Math.random() * 50) + 1;

console.log("Números de lotería: " + numero1 + ", " + numero2 + ", " + numero3 + ", " + numero4 + ", " + numero5);
console.log("Número aleatorio: " + aleatorio.toFixed(2));