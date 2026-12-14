# Evidencias TP16

## Pruebas automáticas (`npm test`)

Salida real:

```text
✔ consulta local devuelve clima disponible con fuente de ejemplo
✔ fallo HTTP devuelve resultado manejable sin romper la consulta
✔ datos inválidos devuelven un error claro

tests 3
pass 3
fail 0
```

Las pruebas no usan internet: el caso de error simula una respuesta 503 y datos inválidos con una función de prueba.

## API local (`GET /api/clima`)

Respuesta real en modo `CLIMA_MODO=local`:

```json
{
  "disponible": true,
  "localidad": "San Miguel de Tucumán",
  "hora": "2026-12-14T10:00",
  "temperaturaC": 24.3,
  "vientoKmh": 12.5,
  "fuente": "ejemplo-local"
}
```

## Ejemplos locales agregados (Catamarca)

```json
{
  "disponible": true,
  "localidad": "San Fernando del Valle de Catamarca",
  "hora": "2026-12-14T10:00",
  "temperaturaC": 30.2,
  "vientoKmh": 14.0,
  "fuente": "ejemplo-local"
}
```

```json
{
  "disponible": true,
  "localidad": "Belén, Catamarca",
  "hora": "2026-12-14T10:00",
  "temperaturaC": 28.1,
  "vientoKmh": 18.4,
  "fuente": "ejemplo-local"
}
```

## Rutas verificadas

- `GET /clima` → 200 (vista EJS con etiqueta de ejemplo)
- `GET /api/clima` → 200 (JSON con los mismos valores)
- `GET /api/reservas` → 200 (reservas siguen disponibles)
- `GET /estado` → 200
