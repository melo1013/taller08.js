/*Problema 10: Extractor de Información Personal*/

let nombreCompleto = "Juan Carlos Pérez González";

let primerNombre = nombreCompleto.substring(0, 4);
let segundoNombre = nombreCompleto.substring(5, 11);
let apellidos = nombreCompleto.substring(13);
let ultimas8 = nombreCompleto.slice(-8);
let soloPerez = nombreCompleto.substring(13, 18);

console.log('Nombre completo: "' + nombreCompleto + '"');
console.log('Primer nombre: "' + primerNombre + '"');
console.log('Segundo nombre: "' + segundoNombre + '"');
console.log('Apellidos: "' + apellidos + '"');
console.log('Últimas 8 letras: "' + ultimas8 + '"');
console.log('Solo "Pérez": "' + soloPerez + '"');