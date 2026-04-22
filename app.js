const express = require('express');
const _ = require('lodash');
const moment = require('moment');

const app = express();

app.get('/', (req, res) => {
  const currentTime = moment().format('YYYY-MM-DD HH:mm:ss');
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Aplicación Vulnerable</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          background-color: #f0f0f0;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          margin: 0;
        }
        .container {
          background-color: white;
          padding: 40px;
          border-radius: 10px;
          box-shadow: 0 0 10px rgba(0,0,0,0.1);
          text-align: center;
        }
        h1 {
          color: #333;
        }
        .time {
          font-size: 24px;
          color: #007bff;
          margin-top: 20px;
        }
        .warning {
          color: #dc3545;
          font-weight: bold;
          margin-top: 20px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>¡Hola Mundo!</h1>
        <p>Esta es una aplicación Node.js simulada, que nos dara vulnerabilidades a proposito 😎.</p>
        <div class="time">Hora actual: ${currentTime}</div>
        <div class="warning">⚠️ Advertencia: Tu computadora podria tener virus.</div>
      </div>
    </body>
    </html>
  `);
});

app.listen(3000, () => {
  console.log('App listening on port 3000');
});