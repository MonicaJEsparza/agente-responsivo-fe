# Universidad Horizonte

Sitio universitario en español construido como una SPA con Angular. Incluye
navegación entre inicio, programas académicos, vida universitaria y admisiones,
con una tabla de licenciaturas, video, galería de imágenes y formulario validado.

## Desarrollo local

Requiere Node.js 24.

```bash
npm install
npm start
```

## Producción

```bash
npm run build
```

Cada cambio en `main` ejecuta la compilación y publica el sitio en GitHub Pages.
Para el repositorio `MonicaJEsparza/agente-responsivo-fe`, la URL pública es
`https://monicajesparza.github.io/agente-responsivo-fe/` cuando el despliegue haya
terminado correctamente.

La interfaz está diseñada para escritorio, con ancho mínimo fijo; no es adaptable
a dispositivos móviles.
