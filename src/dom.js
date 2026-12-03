import { estado } from "./estado.js";
import { contarPendientes } from "./tareas.js";

export function render() {
    // Error 1:
    // (a) Consola: TypeError al intentar llamar a replaceChildren() sobre null; la lista no se pinta.
    // (b) Línea `const lista = document.getElementById("#lista");`: getElementById recibe el id sin "#", así que devuelve null.
    const lista = document.getElementById("lista");
    const resumen = document.querySelector("#resumen");

    // Error 2:
    // (a) Pantalla: solo se muestra el último elemento de estado.tareas en lugar de toda la lista.
    // (b) Línea `lista.replaceChildren();` dentro del `for`: vacía la lista en cada iteración, borrando lo pintado antes.
    lista.replaceChildren();
    for (const tarea of estado.tareas) {  
        const li = document.createElement("li");
        li.textContent = tarea.texto;

        // Error 3:
        // (a) Pantalla: todas las tareas salen marcadas como completadas, aunque en estado.tareas haya falsas.
        // (b) Línea `if (tarea.completada = true)`: usa "=" (asignación) en vez de comparar; asigna true y muta el estado.
        if (tarea.completada) {
            li.classList.add("completada");
        }
        lista.append(li);
    }

    // Error 4:
    // (a) Pantalla: el resumen muestra el código de la función contarPendientes en lugar del número de pendientes.
    // (b) Línea `resumen.textContent = ... ${contarPendientes} ...`: falta invocar la función con `contarPendientes(estado.tareas)`.
    const pendientes = contarPendientes(estado.tareas);
    resumen.textContent = `Tienes ${pendientes} tareas pendientes`;
}