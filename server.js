const express = require('express');
const app = express();

// Configurar EJS
app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');

// Ruta principal (formulario)
app.get("/producto", (req, res) => {
    res.render("producto");
});

// Ruta para procesar el formulario
app.get("/resultado", (req, res) => {
    const nombre = req.query.nombre;
    const precio = parseFloat(req.query.precio);
    const cantidad = parseInt(req.query.cantidad);

    if (isNaN(precio) || isNaN(cantidad)) {
        return res.send("Error: Debes ingresar precio y cantidad válidos.");
    }

    const total = precio * cantidad;

    res.render("resultado", { nombre, precio, cantidad, total });
});

// Crear servidor
app.listen(3000, () => {
    console.log("Servidor express corriendo en http://localhost:3000");
});
