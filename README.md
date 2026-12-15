# Bootstrap Material

[![npm](https://img.shields.io/npm/v/@seip/bootstrap-material.svg)](https://www.npmjs.com/package/@seip/bootstrap-material)
[![jsDelivr](https://data.jsdelivr.com/v1/package/npm/@seip/bootstrap-material/badge)](https://www.jsdelivr.com/package/npm/@seip/bootstrap-material)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

Capa de tema **Material Design** para **Bootstrap 5.3**. CSS puro + un poco de JS vanilla: ripple, elevaciones, FAB,
text fields con etiqueta flotante, chips, snackbar y modo claro/oscuro. Seguís usando Bootstrap igual que siempre.

📖 **Documentación y ejemplos:** https://seip25.github.io/bootstrap-material/

## Instalación

### CDN

```html
<!-- <head> -->
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/@seip/bootstrap-material@1.0.0/dist/mdl-bootstrap.min.css" rel="stylesheet">

<!-- antes de </body> -->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/@seip/bootstrap-material@1.0.0/dist/mdl-bootstrap.min.js"></script>
```

Usá `@1` para recibir siempre la última 1.x. También disponible en unpkg:
`https://unpkg.com/@seip/bootstrap-material@1.0.0/dist/mdl-bootstrap.min.css`

Fuentes recomendadas:

```html
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet">
```

### npm

```bash
npm install bootstrap @seip/bootstrap-material
```

```js
import 'bootstrap/dist/css/bootstrap.min.css';
import '@seip/bootstrap-material/dist/mdl-bootstrap.min.css';
import 'bootstrap';
import '@seip/bootstrap-material'; // ripple, chips, snackbar → window.MDL
```

### Descarga

Descargá los archivos de [`dist/`](dist/) o desde la [página de documentación](https://seip25.github.io/bootstrap-material/#instalacion):

| Archivo | Descripción |
| --- | --- |
| `mdl-bootstrap.css` / `.min.css` | Tema (requerido) |
| `mdl-bootstrap.js` / `.min.js` | Ripple, chips, snackbar, helpers (opcional) |

## Uso rápido

```html
<button class="btn btn-primary">Raised</button>
<button class="btn btn-flat btn-flat-accent">Flat</button>
<button class="btn btn-accent btn-fab" aria-label="Agregar"><span class="material-icons">add</span></button>

<div class="mdl-textfield">
  <input type="email" class="form-control" id="email" placeholder=" ">
  <label for="email" class="mdl-label">Email</label>
  <span class="mdl-bar"></span>
</div>
```

```js
MDL.showSnackbar({ message: 'Guardado', actionText: 'Deshacer', onAction: () => {} });
MDL.setColorScheme('dark'); // 'light' | 'dark' | 'auto'
```

Personalizá colores con variables CSS (`--mdl-primary`, `--mdl-accent`, …). Ver la
[documentación](https://seip25.github.io/bootstrap-material/#tema).

## Desarrollo

```
src/       Fuentes (editá acá)
dist/      Compilado (npm run build)
docs/      Sitio de GitHub Pages (docs/dist se genera en el build)
```

```bash
npm install
npm run build   # genera dist/ y copia a docs/dist/
npm run serve   # sirve docs/ en http://localhost:8080
```

### Publicar

```bash
npm version patch   # o minor / major
npm publish         # corre el build automáticamente (prepublishOnly)
git push --follow-tags
```

### GitHub Pages

En GitHub → **Settings → Pages** → *Deploy from a branch* → `main` / `/docs`.

## Licencia

[Apache-2.0](LICENSE)
