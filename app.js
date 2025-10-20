console.log("Hola Node.js");

import saludar from "./modulos/saludos.js";

console.log(saludar("David"));

import { despedir } from "./modulos/despedida.js";

console.log(despedir("David"));

import { sumar } from "./modulos/operaciones.js";

console.log(`La suma de 2 + 2 es: ${sumar(2, 2)}`);

import { restar } from "./modulos/operaciones.js";

console.log(`La resta de 10 - 8 es: ${restar(10, 8)}`);

import { multiplicar } from "./modulos/operaciones.js";

console.log(`La multiplicación de 5 * 5 es: ${multiplicar(5, 5)}`);

console.log("Servidor ejecutándose en Nodemon....");