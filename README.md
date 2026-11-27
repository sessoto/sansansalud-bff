# SansanSalud BFF — Certamen 3

Backend for Frontend en NestJS que consume la API del sistema hospitalario simulada en Mockoon y la transforma para el portal de autoatención de pacientes.

## Cómo levantarlo

1. **Mock (Mockoon):** abrir Mockoon → *Open local environment* → `sansansalud-mockoon.json` (raíz del repo) → Start. Queda en `http://localhost:3001/api`.
   - Alternativa por consola: `npx @mockoon/cli start --data sansansalud-mockoon.json`
2. **BFF:**
   ```bash
   npm install
   npm run start
   ```
   Queda en `http://localhost:3000` con CORS habilitado.

## Endpoints

| BFF | API Mockoon | Respuestas |
|---|---|---|
| `GET /atenciones` | `GET /api/atenciones` | 200 lista transformada · 500 si la API falla |
| `GET /atenciones/:id` | `GET /api/atenciones/:id` | 200 atención transformada · 404 si no existe · 500 si la API falla |

El mock incluye las respuestas del swagger: `GET /api/atenciones` responde 200 (por defecto) y 500 (con `?error=500`, o marcándola como respuesta por defecto en Mockoon); `GET /api/atenciones/:id` responde 200 para AT-101, AT-102 y AT-103, y 404 para cualquier otro id.

El BFF responde 500 controlado si la API está caída, responde un error, tarda más de 5 segundos o entrega un formato inesperado.

## Estructura

```
src/
├── main.ts                         puerto 3000 + CORS
├── app.module.ts                   registra controlador y servicio
├── atenciones/
│   ├── atenciones.controller.ts    endpoints REST, aplica el mapper, 404
│   └── atenciones.service.ts       consumo con axios + captura de excepciones (500)
├── dto/
│   ├── atencion-api.ts             modelo completo de la API externa
│   └── atencion.ts                 modelo reducido para el frontend
└── utils/
    └── atenciones-mapper.ts        transformación AtencionApi → Atencion
```

## Transformación (mapper)

- Se descartan: `pacienteRut`, `boxAtencion`, `observacionesInternas`, `sucursal`, `codigoArancelario`.
- `paciente` y `medico`: inicial del nombre + punto + apellido (`Constanza Valenzuela` → `C. Valenzuela`).
- `especialidad` en minúsculas (`CARDIOLOGIA` → `cardiologia`).
- `copago` en lugar de `valorConsulta`: FONASA 20 %, ISAPRE 30 %, PARTICULAR 100 %.

Ejemplo (`GET /atenciones/AT-101`):

```json
{
  "id": "AT-101",
  "paciente": "C. Valenzuela",
  "medico": "R. Munoz",
  "especialidad": "cardiologia",
  "fechaHora": "2026-12-01T09:30:00Z",
  "prevision": "FONASA",
  "copago": 9000,
  "estado": "CONFIRMADA"
}
```
