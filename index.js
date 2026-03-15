const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Ruta raíz que responde "Hola, Node.js con NPM" (requisito de la actividad)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Ruta para servir el sitio web de La Pizzería
app.get('/home', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Servir archivos estáticos (CSS, JS, imágenes)
app.use(express.static(path.join(__dirname)));

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
    console.log(`Ruta raíz: http://localhost:${PORT}/ - Responde "Hola, Node.js con NPM"`);
    console.log(`Sitio web: http://localhost:${PORT}/home`);
});
