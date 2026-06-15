// HU-06 — Enviar mensajes de texto
// Como niño usuario, quiero enviar mensajes de texto a mis contactos autorizados,
// para comunicarme dentro de un entorno seguro.

const contactosAutorizados = ["lucas123", "sofia456"];

function verificarContactoAutorizado(destinatario) {
  return contactosAutorizados.includes(destinatario);
}

function analizarContenido(mensaje) {
  const palabrasRiesgo = ["peligro", "secreto", "no le cuentes"];
  const encontrado = palabrasRiesgo.some((palabra) =>
    mensaje.toLowerCase().includes(palabra)
  );
  return encontrado ? "ALERTA_ROJA" : "OK";
}

function enviarMensaje(emisor, destinatario, mensaje) {
  if (!verificarContactoAutorizado(destinatario)) {
    console.log(`[BLOQUEADO] ${destinatario} no es un contacto autorizado.`);
    return null;
  }

  const estadoContenido = analizarContenido(mensaje);

  const mensajeObj = {
    id: Date.now(),
    emisor,
    destinatario,
    mensaje,
    timestamp: new Date().toISOString(),
    estado: estadoContenido,
  };

  console.log(`[MENSAJE ENVIADO]`, mensajeObj);

  if (estadoContenido === "ALERTA_ROJA") {
    console.log(`[ALERTA] Mensaje de riesgo detectado. Notificando al tutor.`);
    notificarTutor(mensajeObj);
  }

  return mensajeObj;
}

function notificarTutor(mensajeObj) {
  console.log(
    `[NOTIFICACIÓN TUTOR] Se detectó contenido de riesgo en el mensaje ID: ${mensajeObj.id}`
  );
}

function obtenerHistorial(emisor, destinatario) {
  console.log(
    `[HISTORIAL] Obteniendo conversación entre ${emisor} y ${destinatario}`
  );
  return [];
}

// Simulación de uso
enviarMensaje("pedro789", "lucas123", "Hola! Cómo estás?");
enviarMensaje("pedro789", "desconocido99", "Hola!");
enviarMensaje("pedro789", "sofia456", "no le cuentes a nadie esto");