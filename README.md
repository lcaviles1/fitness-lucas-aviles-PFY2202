# Vuelta · Diario de entrenamiento

Aplicación React de Lucas Avilés para Desarrollo Frontend II (PFY2202). Permite explorar entrenamientos por categoría, consultar la rutina de ejercicios y armar un plan personal. El navegador conserva las sesiones pendientes y completadas en el dispositivo.

## Ejecutar la aplicación

Con Node.js 22.12 o posterior y npm, ejecuta `npm ci` y luego `npm run dev`. Abre la dirección que imprime Vite. El mismo servidor atiende el catálogo (`GET /api/workouts`) y la consulta de detalle (`POST /graphql`, operación `WorkoutDetail`). Los datos de ejemplo están en `server/workouts.cjs`.

Para revisar la compilación de producción, ejecuta `npm run build` y después `npm run preview`. El servidor de vista previa incluye ambas API mock.

## Ejecutar las pruebas

| Comando | Qué comprueba |
| --- | --- |
| `npm run lint` | Reglas de JavaScript, JSX y hooks en el proyecto. |
| `npm test` | Ejecuta Jest y genera cobertura en `coverage/lcov-report/index.html`. Exige 90 % global en sentencias, funciones y líneas. |
| `npm run e2e` | Inicia Vite en el puerto 4187, ejecuta Cypress en Electron y detiene el servidor. |

Las pruebas de componentes en `tests/App.test.jsx` interactúan con la interfaz mediante React Testing Library. MSW intercepta REST y GraphQL para simular respuestas correctas, vacías y fallidas. Las pruebas de persistencia usan almacenamiento local aislado por caso. Las del middleware ejecutan consultas contra el esquema GraphQL del proyecto.

Cypress utiliza los servicios de la aplicación para probar el filtro, la consulta de distintas rutinas, el registro persistente y el seguimiento de sesiones. El caso de recuperación interrumpe una petición REST y comprueba que el botón de reintento restablezca el catálogo.
