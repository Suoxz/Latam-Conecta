// =========================================================
// LATAM Conecta - JavaScript compartido por las 3 pantallas
// Cada función se usa en una pantalla; las demás no la llaman.
// Las funciones de IA son SIMULACIONES: no hay IA real,
// solo mostramos cómo se vería la interacción.
// =========================================================

// Muestra un mensaje verde de confirmación (retroalimentación)
function mostrarMensaje(idElemento, texto) {
  const caja = document.getElementById(idElemento);
  caja.textContent = texto;
  caja.classList.remove("oculto");
}

function mostrar(id) {
  document.getElementById(id).classList.remove("oculto");
}

function ocultar(id) {
  document.getElementById(id).classList.add("oculto");
}

// =========================================================
// PANTALLA 1 - Viajero frecuente
// =========================================================

function mostrarDetalle() {
  const detalle = document.getElementById("detalle-vuelo");
  detalle.classList.toggle("oculto");
}

// El usuario acepta la sugerencia -> primero pedimos confirmación
function pedirConfirmacion() {
  ocultar("botones-ia");
  ocultar("otras-opciones");
  mostrar("confirmacion");
}

function cancelarCambio() {
  ocultar("confirmacion");
  mostrar("botones-ia");
}

function confirmarCambio() {
  ocultar("confirmacion");
  document.getElementById("hora-vuelo").textContent = "10:30";
  const estado = document.getElementById("estado-vuelo");
  estado.textContent = "A tiempo · LA2047";
  estado.className = "estado estado-ok";
  mostrarMensaje("mensaje-ia", "✔ Listo: cambiaste al vuelo LA2047 de las 10:30. Te enviamos la confirmación por correo.");
}

function verOtrasOpciones() {
  mostrar("otras-opciones");
}

function ignorarSugerencia() {
  ocultar("botones-ia");
  ocultar("otras-opciones");
  mostrarMensaje("mensaje-ia", "Mantienes tu vuelo LA2045. Te avisaremos si el retraso se confirma.");
}

function accesoRapido(nombre) {
  mostrarMensaje("mensaje-acceso", "Abriendo: " + nombre + " (en el prototipo solo se muestra este aviso).");
}

// =========================================================
// PANTALLA 2 - Familia
// =========================================================

// Precio por adulto de cada tarifa (soles). Los niños pagan el 80 %.
const precios = {
  light: 180,
  plus: 260,
  top: 340
};

let adultos = 2;
let ninos = 2;
let tarifaElegida = "";

function calcularTotal(tarifa) {
  const precioAdulto = precios[tarifa];
  const precioNino = precioAdulto * 0.8;
  return Math.round(adultos * precioAdulto + ninos * precioNino);
}

function cambiarPasajeros(tipo, cambio) {
  if (tipo === "adultos") {
    adultos = adultos + cambio;
    // Restricción: siempre debe viajar al menos 1 adulto
    if (adultos < 1) {
      adultos = 1;
    }
    if (adultos > 9) {
      adultos = 9;
    }
  } else {
    ninos = ninos + cambio;
    if (ninos < 0) {
      ninos = 0;
    }
    if (ninos > 9) {
      ninos = 9;
    }
  }
  actualizarPrecios();
}

// Recalcula precios y la recomendación de la IA (retroalimentación inmediata)
function actualizarPrecios() {
  document.getElementById("adultos").textContent = adultos;
  document.getElementById("ninos").textContent = ninos;
  document.getElementById("resumen-pasajeros").textContent = (adultos + ninos) + " pasajeros";

  document.getElementById("total-light").textContent = calcularTotal("light");
  document.getElementById("total-plus").textContent = calcularTotal("plus");
  document.getElementById("total-top").textContent = calcularTotal("top");

  if (tarifaElegida !== "") {
    document.getElementById("total-elegido").textContent = "S/ " + calcularTotal(tarifaElegida);
  }

  recomendarTarifa();
}

// SIMULACIÓN de IA: una regla sencilla que imita una recomendación
function recomendarTarifa() {
  const totalPersonas = adultos + ninos;
  let recomendada = "plus";
  let explicacion = "Viajan " + totalPersonas + " personas y en vacaciones se suele llevar maleta. " +
    "La tarifa Plus incluye 1 maleta por persona y sale más barata que comprar las maletas aparte en Light.";

  if (totalPersonas === 1) {
    recomendada = "light";
    explicacion = "Viajas solo. Si te alcanza con una mochila pequeña, la tarifa Light es la más económica.";
  }

  document.getElementById("texto-recomendacion").textContent =
    "Para tu grupo te recomendamos la tarifa " + (recomendada === "plus" ? "Plus" : "Light");
  document.getElementById("explicacion").textContent = explicacion;

  document.getElementById("tarifa-light").classList.remove("recomendada");
  document.getElementById("tarifa-plus").classList.remove("recomendada");
  document.getElementById("tarifa-" + recomendada).classList.add("recomendada");
}

function mostrarPorQue() {
  document.getElementById("por-que").classList.toggle("oculto");
}

function elegirTarifa(tarifa) {
  tarifaElegida = tarifa;

  document.getElementById("tarifa-light").classList.remove("elegida");
  document.getElementById("tarifa-plus").classList.remove("elegida");
  document.getElementById("tarifa-top").classList.remove("elegida");
  document.getElementById("tarifa-" + tarifa).classList.add("elegida");

  // Prevención de errores: avisar que Light no incluye maleta
  if (tarifa === "light") {
    mostrar("aviso-maleta");
  } else {
    ocultar("aviso-maleta");
  }

  document.getElementById("total-elegido").textContent = "S/ " + calcularTotal(tarifa);
  // Restricción: recién ahora se puede continuar
  document.getElementById("boton-continuar").disabled = false;
}

function continuarCompra() {
  // Evita doble clic (el problema del usuario que presionaba varias veces)
  const boton = document.getElementById("boton-continuar");
  boton.disabled = true;
  boton.textContent = "Guardado ✔";
  mostrarMensaje("mensaje-familia", "✔ Tarifa guardada. El siguiente paso es elegir asientos juntos para tu familia.");
}

// =========================================================
// PANTALLA 3 - Adulto mayor (modo simple)
// =========================================================

let tamanoLetra = 20;
let pasoActual = 1;

function cambiarLetra(cambio) {
  if (cambio === 0) {
    tamanoLetra = 20;
  } else {
    tamanoLetra = tamanoLetra + cambio;
  }
  if (tamanoLetra < 16) {
    tamanoLetra = 16;
  }
  if (tamanoLetra > 32) {
    tamanoLetra = 32;
  }
  document.getElementById("contenido-simple").style.fontSize = tamanoLetra + "px";
}

// Lectura en voz alta real con la API del navegador
function leerEnVozAlta() {
  const texto = document.getElementById("texto-saludo").textContent;
  hablar(texto);
}

function hablar(texto) {
  if ("speechSynthesis" in window) {
    const voz = new SpeechSynthesisUtterance(texto);
    voz.lang = "es-PE";
    voz.rate = 0.9; // un poco más lento para entender mejor
    window.speechSynthesis.speak(voz);
  }
}

function cerrarTodosLosPaneles() {
  ocultar("panel-checkin");
  ocultar("panel-pasaje");
  ocultar("panel-voz");
  ocultar("mensaje-simple");
}

function cerrarPanel(id) {
  ocultar(id);
}

function iniciarCheckin() {
  cerrarTodosLosPaneles();
  pasoActual = 1;
  document.getElementById("paso-checkin").textContent = "Paso 1 de 2";
  document.getElementById("texto-checkin").textContent = "¿Tus datos son correctos? Rosa Pérez · DNI 0812****";
  document.getElementById("boton-checkin").textContent = "Sí, continuar";
  document.getElementById("boton-checkin").disabled = false;
  mostrar("panel-checkin");
}

function siguientePasoCheckin() {
  if (pasoActual === 1) {
    pasoActual = 2;
    document.getElementById("paso-checkin").textContent = "Paso 2 de 2";
    document.getElementById("texto-checkin").textContent = "¿Confirmas tu check-in en el asiento 7C (pasillo)?";
    document.getElementById("boton-checkin").textContent = "Sí, confirmar check-in";
  } else {
    // Botón desactivado para que no se presione varias veces
    document.getElementById("boton-checkin").disabled = true;
    ocultar("panel-checkin");
    mostrarMensaje("mensaje-simple", "✔ ¡Check-in completado! Ya puedes ver tu pasaje.");
    hablar("Check-in completado. Ya puedes ver tu pasaje.");
  }
}

function verPasaje() {
  cerrarTodosLosPaneles();
  mostrar("panel-pasaje");
}

function mostrarAsistenteVoz() {
  cerrarTodosLosPaneles();
  document.getElementById("estado-voz").textContent = "";
  document.getElementById("lo-que-entendi").textContent = "";
  document.getElementById("respuesta-voz").textContent = "";
  ocultar("confirmar-voz");
  mostrar("panel-voz");
}

// SIMULACIÓN de reconocimiento de voz
function escucharVoz() {
  const microfono = document.getElementById("boton-microfono");
  microfono.classList.add("escuchando");
  document.getElementById("estado-voz").textContent = "🎙 Escuchando...";
  document.getElementById("lo-que-entendi").textContent = "";
  document.getElementById("respuesta-voz").textContent = "";
  ocultar("confirmar-voz");

  // Después de 2 segundos "entiende" la pregunta
  setTimeout(function () {
    microfono.classList.remove("escuchando");
    document.getElementById("estado-voz").textContent = "";
    // Mostramos por escrito lo que entendió (transparencia)
    document.getElementById("lo-que-entendi").textContent = "Entendí: \"¿A qué hora sale mi vuelo?\"";
    mostrar("confirmar-voz");
  }, 2000);
}

function vozCorrecta() {
  ocultar("confirmar-voz");
  const respuesta = "Tu vuelo LA2110 sale mañana a las 9:15 desde la puerta 5. Te recomiendo llegar al aeropuerto a las 7:15.";
  document.getElementById("respuesta-voz").textContent = respuesta;
  hablar(respuesta);
}

function llamarAsesor() {
  cerrarTodosLosPaneles();
  mostrarMensaje("mensaje-simple", "📞 Te estamos comunicando con un asesor. Tiempo de espera: 2 minutos.");
}

// =========================================================
// Al cargar la página: si estamos en la pantalla de familia,
// calculamos los precios por primera vez.
// =========================================================
if (document.getElementById("total-light")) {
  actualizarPrecios();
}
