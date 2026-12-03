// src/main.js — arranque y orquestación
import "./style.css";
import { render } from "./dom.js";
import { renderNotas } from "./dom-notas.js";



const h1 = document.querySelector("h1");
h1.textContent = "Gestor de tareas";
h1.classList.add("titulo");

render();
renderNotas();

// ==========================================
// RETO 1: Predice antes de ejecutar
// ==========================================
/*
const lista = document.querySelector("#lista");

const vivos = document.getElementsByClassName("prueba");
const foto = document.querySelectorAll(".prueba");
// Predicción A: 0 y 0 (aún no existe ningún elemento con clase "prueba" en el DOM)
console.log("A:", vivos.length, foto.length);

const li = document.createElement("li");
li.className = "prueba";
li.textContent = "<b>Nueva</b>";
lista.append(li);
// Predicción B: 1 y 0
// Explicación: getElementsByClassName devuelve una HTMLCollection VIVA (se actualiza sola al añadir el li),
// mientras que querySelectorAll devuelve una NodeList ESTÁTICA (una foto fija del momento en que se pidió).
console.log("B:", vivos.length, foto.length);

const h1Reto = document.querySelector("h1");
h1Reto.innerHTML = "<em>Gestor</em>";
// Predicción C: "Gestor" y 1
// Explicación: textContent devuelve solo el texto plano interior sin etiquetas ("Gestor"),
// y children.length vale 1 porque innerHTML ha creado un nodo hijo <em> dentro del <h1>.
console.log("C:", h1Reto.textContent, h1Reto.children.length);

// Predicción D: null
// Explicación: getElementById recibe el nombre del id SIN almohadilla ("lista", no "#lista").
console.log("D:", document.getElementById("#lista"));

// Texto del nuevo li en pantalla: <b>Nueva</b> (literal, con las etiquetas visibles porque textContent no interpreta HTML).
*/