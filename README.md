# La Pizzería - Proyecto Node.js

Sitio web de La Pizzería - Auténtica Pizza Italiana con servidor Node.js utilizando Express.

## Requisitos Previos

- Node.js (versión 14 o superior)
- NPM (incluido con Node.js)

## Instalación

1. Clona o descarga este repositorio
2. Abre una terminal en la carpeta del proyecto
3. Instala las dependencias ejecutando:

```bash
npm install
```

Esto instalará todas las dependencias necesarias (Express y Nodemon) que se encuentran listadas en el archivo `package.json`.

## Ejecutar el Proyecto

### Modo Producción

Para ejecutar el servidor en modo producción:

```bash
npm run start
```

Este comando ejecuta el servidor usando Node.js directamente.

### Modo Desarrollo

Para ejecutar el servidor en modo desarrollo (con reinicio automático al detectar cambios):

```bash
npm run dev
```

Este comando ejecuta el servidor usando Nodemon, que reinicia automáticamente el servidor cuando detecta cambios en los archivos.

## Acceso

Una vez que el servidor esté corriendo, podrás acceder a:

- **Ruta raíz**: http://localhost:3000/ - Responde "Hola, Node.js con NPM" (requisito de la actividad)
- **Sitio web de La Pizzería**: http://localhost:3000/home - Página principal del sitio web
- El servidor también sirve archivos estáticos (CSS, JS, imágenes) desde el directorio raíz

## Estructura del Proyecto

```
.
├── index.js          # Servidor Express principal
├── package.json      # Configuración del proyecto y dependencias
├── index.html        # Página principal del sitio web
├── styles.css        # Estilos CSS
├── script.js         # JavaScript del cliente
├── IMG/              # Carpeta con imágenes
└── README.md         # Este archivo
```

## Dependencias

### Producción
- **express**: Framework web para Node.js que maneja rutas y servidores web básicos

### Desarrollo
- **nodemon**: Herramienta que reinicia automáticamente el servidor al detectar cambios en los archivos

## Scripts Disponibles

- `npm run start`: Ejecuta el servidor con Node.js
- `npm run dev`: Ejecuta el servidor con Nodemon (desarrollo)

## Notas

- El servidor corre en el puerto 3000 por defecto
- Puedes cambiar el puerto configurando la variable de entorno `PORT`
- La ruta raíz (/) responde con "Hola, Node.js con NPM" según los requisitos del proyecto
- El sitio web completo está disponible en la ruta `/home`
