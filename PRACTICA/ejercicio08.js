/*Problema 8: Analizador de Texto*/

let texto = " Aprender JavaScript es muy Divertido ";
let textoLimpio = texto.trim();

console.log('Texto original: "' + texto + '"');
console.log("Longitud original: " + texto.length);
console.log('Texto limpio: "' + textoLimpio + '"');
console.log("Longitud limpia: " + textoLimpio.length);
console.log('En mayúsculas: "' + textoLimpio.toUpperCase() + '"');
console.log('En minúsculas: "' + textoLimpio.toLowerCase() + '"');
console.log("Primer carácter: " + textoLimpio[0]);
console.log("Último carácter: " + textoLimpio[textoLimpio.length - 1]);