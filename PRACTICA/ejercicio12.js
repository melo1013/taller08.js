
/*Problema 12: Procesador de Lista de Compras*/


let listaCompras = "pan,leche,huevos,queso,manzanas";
let productos = listaCompras.split(",");

console.log('Lista original: "' + listaCompras + '"');
console.log("Número de productos: " + productos.length);
console.log("Productos:");
console.log("1. " + productos[0]);
console.log("2. " + productos[1]);
console.log("3. " + productos[2]);
console.log("4. " + productos[3]);
console.log("5. " + productos[4]);

let listaConGuiones = productos.join(" - ");
console.log('Lista con guiones: "' + listaConGuiones + '"');