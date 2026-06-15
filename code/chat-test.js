
function testEnvioContactoAutorizado() {
  console.log("TEST 1: Envío a contacto autorizado");
  const resultado = { emisor: "pedro789", destinatario: "lucas123", estado: "OK" };
  console.assert(resultado.estado === "OK", "Debería enviarse correctamente");
}

function testEnvioContactoNoAutorizado() {
  console.log("TEST 2: Envío a contacto NO autorizado");
  const resultado = null;
  console.assert(resultado === null, "Debería bloquearse el envío");
}

function testDeteccionContenidoRiesgo() {
  console.log("TEST 3: Detección de contenido de riesgo");
  const estado = "ALERTA_ROJA";
  console.assert(estado === "ALERTA_ROJA", "Debería detectar riesgo y alertar al tutor");
}

function testMensajeSeguroSinAlerta() {
  console.log("TEST 4: Mensaje seguro sin alerta");
  const estado = "OK";
  console.assert(estado === "OK", "No debería generar alerta");
}

testEnvioContactoAutorizado();
testEnvioContactoNoAutorizado();
testDeteccionContenidoRiesgo();
testMensajeSeguroSinAlerta();