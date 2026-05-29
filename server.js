
const express = require("express");
const fs = require("fs");

const app = express();

const PORT = 3000;

// MIDDLEWARE
app.use(express.json());

app.use(express.static("public"));


// LEER PRODUCTOS
function leerProductos(){

    const datos =
    fs.readFileSync("./data/productos.json");

    return JSON.parse(datos);

}


// GUARDAR PRODUCTOS
function guardarProductos(productos){

    fs.writeFileSync(
        "./data/productos.json",
        JSON.stringify(productos, null, 2)
    );

}


// GET
app.get("/productos", (req, res) => {

    const productos = leerProductos();

    res.json(productos);

});


// POST
app.post("/productos", (req, res) => {

    const productos = leerProductos();

    const nuevoProducto = {

        id: Date.now(),

        nombre: req.body.nombre,

        precio: req.body.precio,

        categoria: req.body.categoria

    };

    productos.push(nuevoProducto);

    guardarProductos(productos);

    res.json({
        mensaje: "Producto agregado"
    });

});


// PUT
app.put("/productos/:id", (req, res) => {

    const id =
    parseInt(req.params.id);

    const productos =
    leerProductos();

    const index =
    productos.findIndex(p => p.id === id);

    productos[index] = {

        id,

        nombre: req.body.nombre,

        precio: req.body.precio,

        categoria: req.body.categoria

    };

    guardarProductos(productos);

    res.json({
        mensaje: "Producto actualizado"
    });

});


// DELETE
app.delete("/productos/:id", (req, res) => {

    const id =
    parseInt(req.params.id);

    let productos =
    leerProductos();

    productos =
    productos.filter(p => p.id !== id);

    guardarProductos(productos);

    res.json({
        mensaje: "Producto eliminado"
    });

});


// INICIAR SERVIDOR
app.listen(PORT, () => {

    console.log(
        `Servidor en http://localhost:${PORT}`
    );

});

