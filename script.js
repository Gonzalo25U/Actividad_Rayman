let nombreJugador = "Gonzalo";
const personajeSeleccionado = "Rayman";
let vidas = 2;
let puntaje = 150;
let lums = 170;
// Info
function cargarInfo() {
  console.log("Jugador:", nombreJugador);
  console.log("Personaje:", personajeSeleccionado);
  console.log("Vidas restantes:", vidas);
  console.log("Lums totales:", lums);
  console.log("Puntaje final:", puntaje);

  return `
    <p><strong>Jugador:</strong> ${nombreJugador}</p>
    <p><strong>Personaje:</strong> ${personajeSeleccionado}</p>
    <p><strong>Vidas restantes:</strong> ${vidas}</p>
    <p><strong>Lums totales:</strong> ${lums}</p>
    <p><strong>Puntaje final:</strong> ${puntaje}</p>
  `;
}

// Botones info
document.getElementById("mostrarBtn").addEventListener("click", () => {
  const infoDiv = document.getElementById("info");
  const boton = document.getElementById("mostrarBtn");

  if (infoDiv.classList.contains("d-none")) {
    infoDiv.innerHTML = cargarInfo();
    infoDiv.classList.remove("d-none");
    boton.textContent = "Ocultar información";
  } else {
    infoDiv.classList.add("d-none");
    boton.textContent = "Mostrar información";
  }
});

// Botnes variables
document.getElementById("agregarVida").addEventListener("click", () => {
  vidas++;
  document.getElementById("info").innerHTML = cargarInfo();
});

document.getElementById("quitarVida").addEventListener("click", () => {
  if (vidas > 0) vidas--;
  document.getElementById("info").innerHTML = cargarInfo();
});

document.getElementById("agregarLums").addEventListener("click", () => {
  lums += 10; 
  puntaje += 30; 
  document.getElementById("info").innerHTML = cargarInfo();
});

document.getElementById("quitarLums").addEventListener("click", () => {
  if (lums >= 10) {
    lums -= 10;
    puntaje -= 30;
  }
  document.getElementById("info").innerHTML = cargarInfo();
});

document.getElementById("cambiarJugador").addEventListener("click", () => {
  const nuevoNombre = prompt("Ingresa el nombre del nuevo jugador:");
  if (nuevoNombre && nuevoNombre.trim() !== "") {
    nombreJugador = nuevoNombre.trim();
  }
  document.getElementById("info").innerHTML = cargarInfo();
});
