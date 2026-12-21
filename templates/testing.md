# Vitest

Dependencias: `vitest`, `jsdom` y `@angular/build`. Quitar Karma y Jasmine.

`angular.json`, en `build.configurations` y en `architect` (cambiar `<proyecto>`):

```json
"testing": {
  "optimization": false,
  "extractLicenses": false,
  "sourceMap": true,
  "polyfills": ["@angular/compiler"]
}
```

```json
"test": {
  "builder": "@angular/build:unit-test",
  "options": {
    "buildTarget": "<proyecto>:build:testing",
    "providersFile": "src/app/testing/test-providers.ts"
  }
}
```

Si la app aún usa zone.js, añadir `"zone.js"` a esos `polyfills`.

`tsconfig.spec.json`: `"types": ["vitest/globals"]` e incluir `"src/app/testing/*.ts"`.
