/*Problema 1: Calculadora de Ventas*/


let productoA = 1250.75;
let productoB = 890.50;
let productoC = 2340.25;

let total = productoA + productoB + productoC;
let promedio = total / 3;

console.log("Producto A: $" + productoA);
console.log("Producto B: $" + productoB);
console.log("Producto C: $" + productoC);
console.log("Total de ventas: $" + total);
console.log("Promedio por producto: $" + promedio.toFixed(2));