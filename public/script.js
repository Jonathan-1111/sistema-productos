
const formulario =
document.getElementById("formulario");

const tabla =
document.getElementById("tablaProductos");

let editando = false;

let idEditar = null;


// OBTENER PRODUCTOS
async function obtenerProductos(){

    const respuesta =
    await fetch("/productos");

    const productos =
    await respuesta.json();

    tabla.innerHTML = "";

    productos.forEach(producto => {

        tabla.innerHTML += `
            <tr>

                <td>${producto.nombre}</td>

                <td>${producto.precio}</td>

                <td>${producto.categoria}</td>

                <td>

                    <button
                    class="editar"
                    onclick="editarProducto(
                    ${producto.id},
                    '${producto.nombre}',
                    '${producto.precio}',
                    '${producto.categoria}'
                    )">
                        Editar
                    </button>

                    <button
                    class="eliminar"
                    onclick="eliminarProducto(${producto.id})">
                        Eliminar
                    </button>

                </td>

            </tr>
        `;

    });

}


// GUARDAR
formulario.addEventListener("submit",
async function(e){

    e.preventDefault();

    const nombre =
    document.getElementById("nombre").value;

    const precio =
    document.getElementById("precio").value;

    const categoria =
    document.getElementById("categoria").value;


    const datos = {
        nombre,
        precio,
        categoria
    };


    // EDITAR
    if(editando){

        await fetch(`/productos/${idEditar}`,{

            method:"PUT",

            headers:{
                "Content-Type":"application/json"
            },

            body: JSON.stringify(datos)

        });

        editando = false;

        idEditar = null;

    }else{

        // CREAR
        await fetch("/productos",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body: JSON.stringify(datos)

        });

    }

    formulario.reset();

    obtenerProductos();

});


// ELIMINAR
async function eliminarProducto(id){

    await fetch(`/productos/${id}`,{
        method:"DELETE"
    });

    obtenerProductos();

}


// EDITAR
function editarProducto(
    id,
    nombre,
    precio,
    categoria
){

    document.getElementById("nombre").value =
    nombre;

    document.getElementById("precio").value =
    precio;

    document.getElementById("categoria").value =
    categoria;

    editando = true;

    idEditar = id;

}


// INICIAR
obtenerProductos();

