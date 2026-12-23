# Contenido, portadas y datos de demostración

Cómo se gestiona el contenido de un portafolio o web con datos en Firestore y Storage. portafolio-web es el ejemplo.

## Contenido en Firestore

- El orden lo marca un campo `id` numérico (guardado como texto). Se ordena con `Number(id)`; así `10` va después de `9`.
- El documento se llama como el nombre en PascalCase sin tildes ni símbolos (`DRRInmobiliario`, `NodeJs`). Si ya existe, se añade un número.
- Las imágenes y los vídeos van a Storage en `<Carpeta>/<DocId>/<marca-de-tiempo>-<archivo>`. En el documento se guarda la URL con `?alt=media&token=...`.
- Las copias antiguas de portadas, vídeos y documentos sustituidos se guardan fuera del repo antes de cambiar nada.

## Escribir contenido en producción

Para cambios grandes (varios documentos, imágenes y vídeos) se usa un script con `firebase-admin`; para cambios pequeños, el panel de edición del proyecto.

1. El usuario genera una clave de servicio **temporal** (Google Cloud → IAM y administración → Cuentas de servicio → Claves → JSON) y la deja en Descargas. Claude no la abre ni la muestra.
2. Se indica con `GOOGLE_APPLICATION_CREDENTIALS` (ruta al JSON). Nunca va al repo (`service-account*.json` y `*-firebase-adminsdk-*.json` están en `.gitignore`).
3. El script guarda antes una copia de lo que va a sustituir.
4. Las subidas a Storage llevan `firebaseStorageDownloadTokens` en los metadatos para poder construir la URL de descarga.
5. Al terminar, el usuario borra el JSON del disco y la clave en la consola. Una clave de la cuenta `firebase-adminsdk-fbsvc` o de `firebase-adminsdk-<id>` sirve igual.
6. Si Node no encuentra `firebase-admin/app` por ruta absoluta, cargarlo con `createRequire(<carpeta de node_modules>/x.js)`.

## Datos de demostración

- Las capturas, vídeos y demos no usan datos reales de personas ni de negocios.
- Para enseñar una pantalla de administración se crea una copia temporal con `git worktree`, se apunta al emulador de Firestore (`connectFirestoreEmulator`), se abre el acceso solo en esa copia y se siembran datos inventados. Después se borran la copia y el emulador. El repositorio real no se modifica.
- Los datos inventados siguen el modelo real (mismos campos y estados) y cubren varios meses para que las gráficas tengan forma.

## Portadas y vídeos

- Herramienta en `tools/portadas` (ver su README). Mismo diseño en todos los proyectos y una paleta propia por proyecto, sacada de sus colores.
- Se parte de capturas reales de la web o de la app. Las capturas de móvil van en tres teléfonos y las de escritorio en un marco de navegador.
- Peso máximo: imagen < 5 MB, vídeo < 100 MB.
- Un vídeo generado con `MediaRecorder` es WebM sin duración en la cabecera; algunos reproductores no muestran la barra de avance. Si importa, convertirlo a MP4 con otra herramienta.

## Texto público (portafolio, CV)

- No usar la palabra «cliente» para describir los proyectos propios; el negocio se nombra por su nombre.
- No mencionar proyectos cancelados, litigios ni cifras internas de empresas.
- Un proyecto en uso real no enlaza a su demo si un visitante puede crear datos reales. En ese caso se muestra solo el vídeo.
- Un proyecto privado no lleva botón de código.
- Cada experiencia: puesto, proyecto, fechas, lugar y 4-6 responsabilidades en primera persona implícita, empezando por un verbo.

## Comprobar el resultado

- Se captura con Chrome headless (por CDP) en escritorio (1440x900) y móvil (400x860), con el proyecto en `ng serve` o la web publicada.
- No usar el puerto 5060 ni otros que Chrome bloquea (`ERR_UNSAFE_PORT`).
- Si tras actualizar dependencias aparecen errores raros de importación o iconos «undefined», borrar `.angular/cache` y reiniciar.
