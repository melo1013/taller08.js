
/*Problema 4: Calculadora de Interés Simple*/

let capital = 5000;
let tasa = 3.5 / 100;
let tiempo = 2;

let interes = capital * tasa * tiempo;
let montoFinal = capital + interes;

console.log("Capital inicial: $" + capital);
console.log("Tasa de interés: " + (tasa * 100) + "% anual");
console.log("Tiempo: " + tiempo + " años");
console.log("Interés ganado: $" + interes);
console.log("Monto final: $" + montoFinal);