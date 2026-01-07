// server.js
const express = require('express');
const path = require('path');
const app = express();

// Middleware para parsear JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir archivos estáticos desde la carpeta "public"
app.use(express.static(path.join(__dirname, 'public')));

// Rutas “bonitas” para acceder sin la extensión .html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/crear_reserva', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'crear_reserva.html'));
});

app.get('/reserva_detalle', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'reserva_detalle.html'));
});

// Levantar servidor
app.set('port', process.env.PORT || 3000);
app.listen(app.get('port'), () => {
  console.log(`Frontend corriendo en http://localhost:${app.get('port')}`);
});
