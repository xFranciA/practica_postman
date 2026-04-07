const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let productos = [
    { id: 1, nombre: "Laptop HP", precio: 15000, stock: 10, categoria: "Tecnología" },
    { id: 2, nombre: "Mouse Inalámbrico", precio: 350, stock: 25, categoria: "Tecnología" },
    { id: 3, nombre: "Teclado Mecánico", precio: 850, stock: 15, categoria: "Tecnología" },
];
let nextId = 4;

app.get('/api/productos', (req, res) => {
    res.status(200).json({
    success: true,
    total: productos.length,
    data: productos
    });
});

app.get('/api/productos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const producto = productos.find(p => p.id === id);
    if (!producto) {
    return res.status(404).json({ success: false, message: "Producto no encontrado" });
    }
    res.status(200).json({ success: true, data: producto });
});

app.post('/api/productos', (req, res) => {
    const { nombre, precio, stock, categoria } = req.body;
    if (!nombre || !precio) {
    return res.status(400).json({ success: false, message: "nombre y precio son requeridos" });
    }
    const nuevo = { id: nextId++, nombre, precio, stock: stock || 0, categoria: categoria || "General" };
    productos.push(nuevo);
    res.status(201).json({ success: true, message: "Producto creado exitosamente", data: nuevo });
});

app.put('/api/productos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = productos.findIndex(p => p.id === id);
    if (index === -1) {
    return res.status(404).json({ success: false, message: "Producto no encontrado" });
    }
    productos[index] = { ...productos[index], ...req.body, id };
    res.status(200).json({ success: true, message: "Producto actualizado", data: productos[index] });
});

app.delete('/api/productos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = productos.findIndex(p => p.id === id);
    if (index === -1) {
    return res.status(404).json({ success: false, message: "Producto no encontrado" });
    }
    const eliminado = productos.splice(index, 1)[0];
    res.status(200).json({ success: true, message: "Producto eliminado", data: eliminado });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

module.exports = app;
