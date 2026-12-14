# TP16 - Reservas con consulta de clima

Trabajo Práctico 16. Continúa el TP15 (permisos, CSRF, sesiones) y agrega una consulta de temperatura y viento de la ciudad para quien va a una sala.

## Qué se agregó

- Servicio `src/servicios/clima.js` con dos modos:
  - `CLIMA_MODO=local`: lee JSON de ejemplo (sin internet).
  - `CLIMA_MODO=externo`: consulta Open-Meteo con `fetch`, espera máxima de 3 segundos y normaliza hora, temperatura y viento.
- Ejemplos locales incluidos:
  - `src/servicios/clima-ejemplo.json` (San Miguel de Tucumán)
  - `src/servicios/clima-ejemplo-catamarca.json` (San Fernando del Valle de Catamarca)
  - `src/servicios/clima-ejemplo-belen.json` (Belén, Catamarca)
- Rutas nuevas de lectura pública:
  - `GET /clima` (vista EJS)
  - `GET /api/clima` (JSON con los mismos valores)
  - Se puede elegir localidad en local con `?localidad=tucuman|catamarca|belen`
- Vista `views/clima.ejs` con localidad, hora del dato, temperatura, viento y fuente.
- Pruebas automáticas con `node:test` que no usan internet (`test/clima.test.js`).

La disponibilidad de la sala y la fecha de la reserva siguen consultándose en la ficha de cada reserva.

## Requisitos

- Node.js >= 22 (para `--env-file` y `node --test`)
- MongoDB local o Atlas

## Configuración

1. Copiar `.env.example` a `.env`.
2. Completar `MONGODB_URI` y `SESSION_SECRET`.
3. Dejar `CLIMA_MODO=local` para la entrega/pruebas sin internet.

El archivo `.env` no se versiona.

## Instalación y ejecución

```bash
npm install
node --env-file=.env scripts/crear-datos-practica.js
node --env-file=.env src/index.js
```

La app queda en `http://localhost:3000` (o el puerto definido en `PORT`).

## Pruebas automáticas

```bash
npm test
```

Cubre:
- caso de éxito en modo local (fuente `ejemplo-local`, valores normalizados);
- fallo HTTP simulado (respuesta 503 de Open-Meteo) → resultado manejable;
- datos inválidos simulados → error claro.

Las pruebas no realizan solicitudes reales a internet: reemplazan `solicitar` por una función de prueba.

## Comprobación manual (modo local)

```bash
# API
curl http://localhost:3000/api/clima

# Web
# abrir http://localhost:3000/clima
```

Resultado esperado en local: JSON/vista con localidad `San Miguel de Tucumán`, hora del dato, temperatura, viento y fuente `ejemplo-local` (dato ficticio).

## Refactor realizado

Se centralizó la consulta de clima en un controlador dedicado (`src/controladores/clima.js`) con un único método `obtenerClima()` que usan tanto `GET /clima` como `GET /api/clima`. 

Comparación antes/después:
- **Antes:** no existía la integración de clima.
- **Después:** web y API obtienen el mismo objeto desde la misma función (`consultarClima()` → `obtenerClima()`), por lo que no se duplica la lógica de presentación/obtención entre EJS y JSON.
- Verificación: `/api/clima` y `/clima` muestran los mismos valores en modo local; `npm test` y `npm run check` pasan.

## Rutas nuevas

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/clima` | Vista EJS con clima (lectura pública) |
| GET | `/api/clima` | JSON con el mismo clima (lectura pública) |
| GET | `/api/clima?localidad=catamarca` | Ejemplo local San Fernando del Valle de Catamarca |
| GET | `/api/clima?localidad=belen` | Ejemplo local Belén (Catamarca) |

## Reservas (sin cambios funcionales)

Las rutas de reservas siguen con el comportamiento del TP15: login, CSRF, permisos por propietario y límite de intentos. La ruta de clima es solo lectura.

## Evidencias sugeridas

- Salida de `npm test` con 3 casos aprobados.
- Respuesta de `GET /api/clima` en modo local (200).
- Vista `/clima` con etiqueta de ejemplo.
- Un listado de reservas y un cambio permitido al dueño (comprobación de no regresión).
