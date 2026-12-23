# Proyectos Angular: reglas de trabajo

El estándar está en `angular-standard` (`docs/MIGRATION.md`, `docs/ARCHITECTURE.md`, `templates/`), junto a los proyectos.

- Responder en español, breve y sin jerga innecesaria.
- Pocos comentarios en el código, de una línea.
- Preferir la CLI que automatiza a largas listas de pasos manuales.
- `gh` no está instalado: el usuario abre y mergea las PR y crea los tags. Dar título y descripción en español.
- Hacer push solo cuando el usuario lo pida. Si el trabajo está en `main`, crear rama.
- No leer archivos `.env` ni mostrar el token de `~/.npmrc`.
- No parar el `npm start` del usuario ni ejecutar `npm ci` mientras corre: usar `git worktree`.
- El lock se genera con npm 10, el de la CI.
- No renombrar campos ni colecciones de Firestore, rutas ni parámetros de la URL.
- No crear `firestore.rules` o `storage.rules` sin copiar antes las de la consola.
- Al migrar a nex-ui el diseño puede cambiar si mejora: usar los componentes tal como son y ajustar con variables `--nex-*`, sin `::ng-deep`. Proponer el rediseño antes de aplicarlo y avisar de los cambios visuales.
- Claves de servicio de Firebase: temporales, las genera el usuario y no se abren, muestran ni suben; el usuario las borra al terminar (ver `docs/CONTENT.md`).
- Capturas, vídeos y demos con datos inventados (emulador de Firestore), nunca con datos reales.
- Antes de sustituir contenido en producción, guardar una copia de lo anterior.
