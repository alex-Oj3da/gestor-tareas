// src/main.js — arranque, coordinación y eventos
import "./style.css";
import { estado } from "./estado.js";
import {
  agregarTarea,
  toggleTarea,
  borrarTarea,
  borrarCompletadas,
} from "./tareas.js";
import { render } from "./dom.js";
import { renderNotas } from "./dom-notas.js";

const h1 = document.querySelector("h1");
if (h1) {
  h1.textContent = "Gestor de tareas";
  h1.classList.add("titulo");
}

// 1. Pintado inicial
render();
renderNotas();

// 2. Reto 1: Modo oscuro completo + atajo Escape
const btnTema = document.querySelector("#btn-tema");

function actualizarTextoBotonTema() {
  if (!btnTema) return;
  const esOscuro = document.body.classList.contains("oscuro");
  btnTema.textContent = esOscuro ? "☀️ Modo claro" : "🌙 Modo oscuro";
}

function cambiarTema() {
  document.body.classList.toggle("oscuro");
  actualizarTextoBotonTema();
}

if (btnTema) {
  actualizarTextoBotonTema();
  btnTema.addEventListener("click", cambiarTema);
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.body.classList.remove("oscuro");
    actualizarTextoBotonTema();
  }
});

// 3. Formulario + Reto 2: validación de vacíos y duplicados
const form = document.querySelector("#form-tarea");
const input = document.querySelector("#input-tarea");
const errorForm = document.querySelector("#error-form");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const texto = input.value.trim();

  if (!texto) {
    if (errorForm) {
      errorForm.textContent = "Escribe una tarea antes de añadir.";
    }
    input.focus();
    return;
  }

  const textoNormalizado = texto.toLowerCase();
  const esDuplicada = estado.tareas.some(
    (tarea) => tarea.texto.trim().toLowerCase() === textoNormalizado
  );

  if (esDuplicada) {
    if (errorForm) {
      errorForm.textContent = "Esa tarea ya está en la lista.";
    }
    input.focus();
    return;
  }

  if (errorForm) {
    errorForm.textContent = "";
  }

  estado.tareas = agregarTarea(estado.tareas, texto);
  input.value = "";
  input.focus();
  render();
});

// 4. Delegación de eventos en #lista para completar y borrar
const lista = document.querySelector("#lista");

lista.addEventListener("click", (e) => {
  const boton = e.target.closest("button[data-accion]");
  if (!boton) return;

  const li = boton.closest("li");
  if (!li) return;

  const id = Number(li.dataset.id);
  const accion = boton.dataset.accion;

  if (accion === "toggle") {
    estado.tareas = toggleTarea(estado.tareas, id);
    render();
  } else if (accion === "borrar") {
    estado.tareas = borrarTarea(estado.tareas, id);
    render();
  }
});

// 5. Reto 3: Botón "Borrar completadas"
const btnLimpiar = document.querySelector("#btn-limpiar");

if (btnLimpiar) {
  btnLimpiar.addEventListener("click", () => {
    estado.tareas = borrarCompletadas(estado.tareas);
    render();
  });
}