const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());
app.get('/', (req, res) => {
res.send('¡Hola desde Express!');
});
app.listen(PORT, () => {
console.log(`Servidor corriendo en
http://localhost:${PORT}`);
});

app.post('/usuarios', (req, res) => {
const usuario = req.body;
res.status(201).json({ mensaje: 'Usuario creado',
usuario });
});
app.put('/usuarios/:id', (req, res) => {
const { id } = req.params;
const datos = req.body;
res.json({ mensaje: `Usuario ${id} actualizado`,
datos });
});
app.delete('/usuarios/:id', (req, res) => {
const { id } = req.params;
res.json({ mensaje: `Usuario ${id} eliminado` });
});