const { consultarClima } = require("../servicios/clima");

function crearControladorClima() {
  async function obtenerClima(opciones = {}) {
    return consultarClima(opciones);
  }

  async function mostrarClima(req, res) {
    const localidad = req.query.localidad;
    const clima = await obtenerClima({ localidad });

    return res.render("clima", {
      titulo: "Clima para ir a la sala",
      clima,
      localidadActual: localidad || "tucuman",
    });
  }

  async function obtenerClimaApi(req, res) {
    const clima = await obtenerClima({ localidad: req.query.localidad });
    return res.json(clima);
  }

  return { mostrarClima, obtenerClimaApi, obtenerClima };
}

module.exports = { crearControladorClima };
