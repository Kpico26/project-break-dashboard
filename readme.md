# Project Break 1 — Dashboard

Proyecto del **Project Break número 1** del Curso de Desarrollo Web con IA de **The Bridge**. Es un dashboard personal creado con HTML, CSS y JavaScript vanilla que reúne herramientas útiles en una página principal y permite abrir cada una también de forma independiente.

**Estudiante:** Kevin F Pico

## Acceso público

El proyecto estará disponible públicamente a través de GitHub Pages.

**Enlace de acceso:** _[Añadir aquí la URL pública de GitHub Pages]_

## Funcionalidades

- **Dashboard (`index.html`):** reúne el reloj, el clima, el generador de contraseñas y la lista de enlaces.
- **Reloj digital (`digital-clock.html`):** muestra la hora en formato de 24 horas, la fecha (`DD/MM/AAAA`) y un mensaje según la hora del día. Se actualiza cada segundo.
- **Clima (`weather.html`):** presenta las condiciones actuales —ciudad, estado del tiempo, temperatura, precipitaciones, humedad y viento— y la previsión por horas. La ciudad predeterminada es Madrid.
- **Generador de contraseñas (`key-generator.html`):** permite elegir una longitud de 12 a 50 caracteres y genera una contraseña con mayúsculas, minúsculas, números y símbolos.
- **Lista de enlaces (`short-list.html`):** permite añadir y eliminar enlaces. Se guardan en `localStorage` para conservarlos en el mismo navegador.
- **Fondos aleatorios:** las páginas cambian entre las imágenes del proyecto cada 15 segundos.
- **Diseño adaptable:** una hoja de estilos común organiza la interfaz para distintos tamaños de pantalla.

## Tecnologías

- HTML5
- CSS3
- JavaScript
- `localStorage` para guardar enlaces
- [WeatherAPI](https://www.weatherapi.com/) para los datos meteorológicos

## Estructura del proyecto

```text
.
├── index.html
├── digital-clock.html
├── key-generator.html
├── short-list.html
├── weather.html
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── background.js
│   ├── clock.js
│   ├── links.js
│   ├── password.js
│   └── weather.js
└── assets/
    └── img/
```

## Cómo ejecutar

1. Clona o descarga este repositorio.
2. Abre `index.html` en un navegador, o sirve la carpeta con una extensión como **Live Server**.
3. Para consultar el clima, se necesita conexión a Internet y una clave válida de WeatherAPI configurada en `js/weather.js`.

> **Nota sobre la API:** el proyecto es una web estática; cualquier clave incluida en el JavaScript del navegador puede ser visible para los visitantes. No publiques claves privadas. Para una publicación pública, utiliza una clave restringida por el proveedor o un servicio backend que proteja la clave.

> **Nota sobre las contraseñas:** este generador forma parte de un proyecto educativo. Para cuentas sensibles, utiliza un gestor de contraseñas o un generador basado en una fuente criptográficamente segura.

## Configuración de GitHub Pages

Para publicar el proyecto, abre **Settings → Pages** en el repositorio de GitHub, selecciona la rama `main` y la carpeta raíz (`/(root)`) como origen. Guarda los cambios y espera a que GitHub Pages publique el sitio. Después, sustituye el texto provisional de **Enlace de acceso** por la URL que GitHub proporcione.
