// src/dom-notas.js — renderizado de notas en el DOM sin innerHTML
import {
  alumnos,
  calcularMedia,
  ordenarPorNotaDesc,
  contarAprobados,
} from "./notas.js";

export function renderNotas(notaMinima = 5) {
  const listaNotas = document.querySelector("#lista-notas");
  const resumenNotas = document.querySelector("#resumen-notas");

  if (!listaNotas || !resumenNotas) {
    return;
  }

  listaNotas.replaceChildren();

  const ordenados = ordenarPorNotaDesc(alumnos);

  for (const alumno of ordenados) {
    const li = document.createElement("li");
    const haAprobado = alumno.nota >= notaMinima;

    li.textContent = `${alumno.nombre}: ${alumno.nota} (${
      haAprobado ? "Aprobado" : "Suspenso"
    })`;
    li.classList.add(haAprobado ? "aprobado" : "suspenso");

    listaNotas.append(li);
  }

  const media = calcularMedia(alumnos);
  const aprobados = contarAprobados(alumnos, notaMinima);

  resumenNotas.textContent = `Media: ${media} · Aprobados: ${aprobados} de ${alumnos.length} (mínimo ${notaMinima})`;
}