# FitTrack – Seguimiento de entrenamientos

Proyecto de la **Semana 8** de *Desarrollo Frontend II (PFY2202)*:
**"Desarrollando componentes frontend con calidad en el código"**.

Aplicación en React donde los usuarios ven los entrenamientos disponibles, revisan su detalle,
y arman un plan personal marcando lo que van completando.

## Requisitos

- Node.js 18 o superior
- npm

## Instalación y ejecución

```bash
npm install
npm start          # http://localhost:3000
```

## Arquitectura de la app

| Requisito | Implementación |
| --- | --- |
| API REST mock (título, duración, categoría) | `GET /api/workouts` (acepta `?category=`) – `src/api/restClient.js` |
| API GraphQL mock (ejercicios, repeticiones, calorías) | `POST /graphql`, query `WorkoutDetails` – `src/api/graphqlClient.js` |
| Listado y detalle individual | `WorkoutList`, `WorkoutCard`, `WorkoutDetail` |
| Registrar y seguir planes | `usePlan` + `PlanSummary` (se guarda en `localStorage`) |

Ambas APIs son simuladas con **MSW** (`src/mocks/handlers.js`). En el navegador corren con un
Service Worker (`public/mockServiceWorker.js`), y en Jest con `msw/node`, por lo que la app
no necesita backend real. Para desactivar los mocks: `REACT_APP_USE_MOCKS=false`.

```
src/
├── api/          Clientes REST y GraphQL
├── components/   Componentes de UI (cada uno con su .test.js)
├── hooks/        useWorkouts, useWorkoutDetails, usePlan
├── mocks/        Datos y handlers MSW (browser + node)
├── utils/        Formateo
└── App.js
cypress/
├── e2e/          Pruebas end-to-end
└── support/
```

## Pruebas unitarias (Jest + React Testing Library + MSW)

```bash
npm run test:ci         # ejecuta una vez
npm run test:coverage   # ejecuta con reporte de cobertura (carpeta coverage/)
npm test                # modo interactivo (watch)
```

- Todas las integraciones con el backend (REST y GraphQL) se responden con MSW.
- Se prueban casos de éxito **y** de error (HTTP 500, GraphQL `errors`, reintentos).
- `package.json` define un umbral de cobertura global de **90 %** en sentencias, funciones y
  líneas; si baja de ese valor, el comando falla.

Resultado actual: **52 pruebas, 100 % Stmts / 100 % Funcs / 100 % Lines** (94,66 % Branch).

## Linting (ESLint)

La configuración está en la sección `eslintConfig` de `package.json`
(`react-app`, `react-app/jest` + reglas propias: `capitalized-comments`, `no-console`, `eqeqeq`).

```bash
npm run lint        # falla si hay errores o warnings
npm run lint:fix    # corrige automáticamente lo que se pueda
```

## Pruebas E2E (Cypress)

```bash
npm run e2e         # levanta la app y ejecuta Cypress en modo headless
npm run e2e:open    # levanta la app y abre la interfaz de Cypress
```

Alternativa manual: en una terminal `npm start`, y en otra `npm run cypress:open` o `npm run cypress:run`.

| Archivo | Flujo que simula el usuario |
| --- | --- |
| `1-listado-entrenamientos.cy.js` | Entra a la app y ve el listado (REST) |
| `2-filtro-categoria.cy.js` | Filtra por categoría y vuelve a "Todas" |
| `3-detalle-entrenamiento.cy.js` | Abre y cierra el detalle (GraphQL) |
| `4-plan-entrenamiento.cy.js` | Arma su plan, completa, quita y recarga la página |

Las pruebas usan selectores `data-testid` (resistentes a cambios de estilos) y parten siempre
de un estado limpio (`cy.visitApp()` limpia `localStorage`).

## Entrega

Repositorio de GitHub con el nombre `fitness-nombre-apellido-PFY2202`
(reemplaza *nombre* y *apellido* por los tuyos, en minúsculas), y compartir la URL con el docente.
