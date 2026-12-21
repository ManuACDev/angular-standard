# Migrar un proyecto al estándar

Cada paso va en su propia rama y PR, con lint, tests y build en verde.

## Antes de empezar

- Medir el punto de partida: `npm ci`, build y tests, antes de cambiar nada. Si los tests ya fallan, pasar a Vitest en el paso 1 para no arreglarlos dos veces.
- Comprobar qué usa Firebase. Si el repositorio no tiene `firestore.rules` o `storage.rules`, no crearlas sin copiar antes las de la consola: desplegarlas pisa las de producción.

## Orden

### 1. CI/CD

Copiar de [templates](../templates) y adaptar:

- `.github/workflows/`: dejar solo lo que el proyecto use. Sin nex-ui sobran `packages: read`, `registry-url`, `scope` y `NODE_AUTH_TOKEN`. Con functions o reglas, añadir sus jobs y sus `--only`.
- `.nvmrc`, `.npmrc` (solo con nex-ui), `engines` (`>=22.12.0 <23.0.0`) y los scripts `lint` (`eslint .`) y `test:ci` (`ng test --watch=false`).
- `eslint.config.js`. Con código antiguo, dejar como aviso las reglas de "Angular moderno", `prefer-inject`, `template/prefer-control-flow` y `template/prefer-self-closing-tags` hasta el paso 4. Quitar la regla de `features/` si aún no existe esa estructura.
- Las cabeceras de `firebase.headers.json`, solo si el build pone hash a todos los `.js` y `.css` (`outputHashing: all`).

Desde entonces solo despliega la CI.

#### Primera fase: solo build

Si el repositorio aún no tiene lint ni tests, usar la misma [ci.yml](../templates/.github/workflows/ci.yml) con estos cambios (ejemplo: portafolio-angular):

- Quitar `npm run lint` y `npm run test:ci`.
- Sin `deploy.yml` todavía, cambiar sus disparadores por `pull_request` y `push` a `main`, y añadir `concurrency`. Al añadir `deploy.yml`, volver a los de la plantilla para no ejecutarla dos veces.

### 2. Angular 21

- Las versiones del [README](../README.md), sin `overrides`.
- Builder `@angular/build`.

### 3. nex-ui

- Instalar `@manuacdev/nex-ui` y crear el tema (ejemplo: `src/styles/_drreal-theme.scss` de drreal-estate).
- El aspecto se cambia con variables `--nex-*`. Si falta algo, se añade en nex-ui, se publica por tag y se instala.

### 4. Estructura y código

- Lo que dice [ARCHITECTURE.md](ARCHITECTURE.md): carpetas, componentes pequeños, SCSS y código en inglés.

### 5. Dependencias y tests

- Quitar las dependencias sin uso y pasar `npm audit`.
- Vitest, si no se hizo en el paso 1 (ver `templates/testing.md`).
- Sin zone.js.

## Tropiezos ya resueltos

| Problema | Solución |
| --- | --- |
| `npm ci` con `npm start` en marcha da EPERM y deja `node_modules` a medias | Parar el servidor o trabajar en otra copia (`git worktree`) |
| npm 10.9.0 falla con `edgesOut` al instalar Vitest | Instalar con `npx npm@11 install`, ejecutar `npm install --package-lock-only` con npm 10 (el de la CI) y comprobar que `npm ci` pasa |
| Los dobles globales en `setupFiles` no se aplican | Registrarlos con `providersFile` |
| Las plantillas fallan en los tests con datos vacíos | El doble devuelve los objetos anidados que la plantilla lee |
| AngularFire pide el compilador JIT en los tests | `polyfills: ["@angular/compiler"]` en la configuración `testing` |
| El migrador a Vitest reindenta a 4 espacios y escribe dobles parciales que no compilan | Volver a 2 espacios y usar `createSpyObj` |
| `vi.spyOn` llama al método real, al contrario que Jasmine | Añadir `mockImplementation` |
| `fakeAsync` necesita zone.js | `vi.useFakeTimers()` y `vi.advanceTimersByTimeAsync()` |
| `firebase-admin` 14 elimina `admin.auth()` y `admin.firestore()` | Importar de `firebase-admin/auth` y `firebase-admin/firestore` |
| ESLint 9 no tiene `require-jsdoc` ni `valid-jsdoc` | Quitarlas de la configuración de Google |
| Tras actualizar nex-ui se ve la versión anterior | Parar el servidor, borrar `.angular/cache` y Ctrl+F5 |

No se renombran los campos y colecciones de Firestore, los valores guardados, las rutas ni los parámetros de la URL.

Al probar funciones, no disparar avisos que lleguen a usuarios reales.

## Lo que hace el propietario

- Crear el secreto de despliegue (`firebase init hosting:github`) antes de abrir la primera PR. El comando muestra el nombre del secreto: ponerlo en `deploy.yml` y borrar los workflows que genera.
- Dar acceso al paquete nex-ui a cada repositorio (ajustes del paquete, *Manage Actions access*).
- Crear los tags que publican nex-ui.
