const ejemplo = require("./clima-ejemplo.json");
const ejemploCatamarca = require("./clima-ejemplo-catamarca.json");
const ejemploBelen = require("./clima-ejemplo-belen.json");

const URL_OPEN_METEO =
  "https://api.open-meteo.com/v1/forecast?latitude=-26.8241&longitude=-65.2226&current=temperature_2m,wind_speed_10m&timezone=America/Argentina/Tucuman";

function normalizarClima(dato, fuente) {
  const hora = dato?.hora ?? dato?.current?.time;
  const temperatura = dato?.temperaturaC ?? dato?.current?.temperature_2m;
  const viento = dato?.vientoKmh ?? dato?.current?.wind_speed_10m;
  const localidad = dato?.localidad ?? "San Miguel de Tucumán";

  if (
    typeof localidad !== "string" ||
    localidad.trim() === "" ||
    typeof hora !== "string" ||
    !Number.isFinite(Date.parse(hora)) ||
    !Number.isFinite(temperatura) ||
    !Number.isFinite(viento)
  ) {
    return { disponible: false, mensaje: "Datos de clima inválidos." };
  }

  return {
    disponible: true,
    localidad: localidad.trim(),
    hora,
    temperaturaC: Number(temperatura),
    vientoKmh: Number(viento),
    fuente,
  };
}

function ejemploPorLocalidad(localidad) {
  const clave = String(localidad || "tucuman")
    .trim()
    .toLowerCase();

  if (clave === "belen" || clave === "belén") return ejemploBelen;
  if (clave === "catamarca" || clave === "sfvc") return ejemploCatamarca;
  return ejemplo;
}

async function consultarClima(opciones = {}) {
  const modo = opciones.modo ?? process.env.CLIMA_MODO ?? "local";

  if (modo === "local") {
    return normalizarClima(
      opciones.dato ?? ejemploPorLocalidad(opciones.localidad),
      "ejemplo-local"
    );
  }

  if (modo !== "externo") {
    throw new Error("Revisá CLIMA_MODO.");
  }

  const solicitar = opciones.solicitar ?? globalThis.fetch;
  const signal = AbortSignal.timeout(3000);

  try {
    const respuesta = await solicitar(URL_OPEN_METEO, { signal });

    if (!respuesta.ok) {
      return { disponible: false, mensaje: "Open-Meteo no está disponible." };
    }

    const dato = await respuesta.json();
    return normalizarClima(
      {
        localidad: "San Miguel de Tucumán",
        hora: dato?.current?.time,
        temperaturaC: dato?.current?.temperature_2m,
        vientoKmh: dato?.current?.wind_speed_10m,
      },
      "Open-Meteo"
    );
  } catch (error) {
    const mensaje =
      signal.aborted || error.name === "TimeoutError"
        ? "Open-Meteo tardó demasiado."
        : "No se pudo leer el clima.";

    return { disponible: false, mensaje };
  }
}

module.exports = { consultarClima, normalizarClima };
