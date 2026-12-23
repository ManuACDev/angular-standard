# Portadas y vídeos

Genera la portada (PNG 1600x800) y un vídeo (WebM, unos 25 s) de un proyecto a partir de capturas. Mismo diseño para todos; cada proyecto lleva su paleta (`theme`).

1. Copia las capturas aquí y crea `cfg.json` a partir de `cfg.example.json` (una entrada por proyecto).
2. `node serve.js` en una terminal.
3. Con la variable `CHROME` apuntando a Chrome:
   - `node make.js cover <proyecto> portada.png`
   - `node make.js video <proyecto> video.webm`

Capturas: 1440x900. Para componentes sueltos, mejor 720x450 con `deviceScaleFactor` 2 para que salgan grandes. Las portadas con móviles usan `shots` (tres capturas verticales) en lugar de una; las de apps de escritorio, `bare: true`.

No uses datos reales en las capturas: usa el emulador de Firestore con datos inventados (ver `docs/CONTENT.md`).
