import express from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());
// Se le pone guión a req porque no se va a usar, 
// y así se evita el error de variable no usada
app.get('/', (_req, res) => {
  res.json({
    ok: true,
    message: 'Hola desde Docker + Node.js + Express 👍',
  })
});

app.get('/saludo', (_req, res) => {
  res.json({
    ok: true,
    message: 'Ruta saludo funcionando correctamente! 👋',
  })
});


app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor funcionando en http://0.0.0.0:${PORT}`);
});