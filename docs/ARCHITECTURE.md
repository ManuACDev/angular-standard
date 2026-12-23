# Arquitectura

Estructura estándar para los proyectos Angular. drreal-estate es el ejemplo.

## Carpetas

```text
src/app/
  core/       lógica única de la aplicación, sin interfaz
    guards/  models/  services/  utils/
  layout/     marco de la aplicación (header, footer, sidebar...)
  shared/     lo que usan varias áreas
    components/
  features/   una carpeta por área funcional
    <área>/
      <área>.component.*   pantalla principal del área
      <nombre>/            otras pantallas y bloques del área
      <área>.routes.ts     si el área tiene rutas propias
  testing/    utilidades y dobles de test
```

## Dónde va cada cosa

- Un componente que se reutiliza y no sabe nada de su área (solo recibe datos y proyecta contenido) va en `shared/components`, aunque de momento lo use una sola.
- Las pantallas y los bloques propios de un área van en `features/<área>/`.
- Un componente genérico y reutilizable entre proyectos (botón, campo, modal, toast...) no va aquí: va en [`@manuacdev/nex-ui`](https://github.com/ManuACDev/nex-ui). `shared/components` es solo para componentes propios del proyecto.
- `core/` no importa de `features/`, `layout/` ni `shared/`.
- `features/`, `layout/` y `shared/` no acceden a Firebase directamente: usan un servicio de `core/services`. Lo comprueba ESLint.

## Nombres

- Cada carpeta es un componente y se llama igual que él: `features/contact/contact.component.ts`, `ContactComponent`, `app-contact`.
- Una o dos palabras, sin sufijos `-page` ni `-section`.
- El nombre dice qué es: `hero`, `testimonials`, `property-detail`, `confirm-dialog`.
- Las listas de administración llevan `-list` (`user-list`, `property-list`) para no chocar con las pantallas públicas.
- El `.spec.ts` va junto al archivo que prueba.

## Idioma

El código de `src/app` (archivos, clases, métodos, variables) va en inglés. No se renombra, aunque esté en español, lo que es un contrato o lo que lee el usuario:

- Campos, colecciones y documentos de Firestore.
- Valores guardados (`venta`, `usuario`, `piso`...).
- Claves de formulario y de funciones que coinciden con esos campos (`nombre`, `correo`, `perfil`).
- Rutas y parámetros de la URL (`/propiedades`, `?usuario=`).
- Textos de la interfaz, mensajes y comentarios.

Renombrar cualquiera de ellos rompe datos o enlaces sin que el compilador avise.

## Código

- Componentes standalone, con signals y `OnPush`.
- Sin `console.log`: solo `console.error` y `console.warn`. Lo comprueba ESLint.

## Estilos

- SCSS.
- El aspecto de los componentes de nex-ui se cambia con variables `--nex-*` en el tema del proyecto (`src/styles/_<proyecto>-theme.scss`), nunca con `::ng-deep`.
- Los iconos salen de `nex-icon`; un componente propio solo para los que no tenga.
- Los botones se distinguen por jerarquía (`typeButton`: primary, secondary, tertiary), no por color. El color de cada tipo sale del tema.
- Un componente propio no lleva colores sueltos: si hace falta uno, se define como variable `--nex-*` en el tema. Excepción aceptada: colores de marca (LinkedIn, GitHub) como variable local.
- Con un header fijo, las secciones con ancla llevan `scroll-margin-top` para que el título no quede tapado.
- Los avisos (`nex-toast`) se colocan en el tema (`--nex-toast-offset`) y no tapan el header fijo.

## Listas largas

- Una lista de más de una página se pagina con `nex-paginator`: señales `offset` y `limit`, un `computed` `start` (vuelve a 0 si la página ya no existe al borrar) y otro `visible` con el `slice`. Al cambiar de página se sube al inicio de la sección.
- El paginador solo se pinta si hay más elementos que el primer tamaño de página.
- Las cuadrículas de tarjetas usan `display: grid` con columnas definidas; en móvil, 2 columnas.
- Cada lista lleva un test con tres casos: primera página con paginador, segunda página con el resto, y lista corta sin paginador.

## Componentes con acciones de administrador

- Los botones de editar y borrar (`app-editable`) no pueden depender de la altura de la tarjeta: un `height: 100%` en la tarjeta los empuja y la fila siguiente los tapa. La tarjeta tiene altura natural y las acciones van debajo (`inline`) o encima en una esquina que no tape el contenido.
- Se comprueba siempre con sesión de administrador.

## Datos asíncronos

- Cada lectura se convierte en señales con `loadResource` (`core/utils`): datos, `loading` y `failed`.
- Mientras carga se muestra `nex-skeleton` y, si falla, `nex-banner` con el mensaje de error. No se dejan secciones vacías.
- Si la página usa anclas (`/#seccion`), `keepAnchorInView` (`core/utils`) mantiene la sección a la vista mientras los datos cambian la altura de la página; se detiene al primer gesto del usuario.
