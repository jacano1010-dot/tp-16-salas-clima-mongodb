const test = require("node:test");
const assert = require("node:assert/strict");

const { consultarClima } = require("../src/servicios/clima");

test("consulta local devuelve clima disponible con fuente de ejemplo", async () => {
  const clima = await consultarClima({ modo: "local" });

  assert.equal(clima.disponible, true);
  assert.equal(clima.localidad, "San Miguel de Tucumán");
  assert.equal(clima.fuente, "ejemplo-local");
  assert.equal(typeof clima.hora, "string");
  assert.equal(typeof clima.temperaturaC, "number");
  assert.equal(typeof clima.vientoKmh, "number");
});

test("fallo HTTP devuelve resultado manejable sin romper la consulta", async () => {
  const clima = await consultarClima({
    modo: "externo",
    solicitar: async () => new Response(null, { status: 503 }),
  });

  assert.deepEqual(clima, {
    disponible: false,
    mensaje: "Open-Meteo no está disponible.",
  });
});

test("datos inválidos devuelven un error claro", async () => {
  const clima = await consultarClima({
    modo: "externo",
    solicitar: async () =>
      new Response(
        JSON.stringify({
          current: {
            time: "2026-12-14T10:00",
            temperature_2m: "calor",
            wind_speed_10m: 12,
          },
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      ),
  });

  assert.deepEqual(clima, {
    disponible: false,
    mensaje: "Datos de clima inválidos.",
  });
});
