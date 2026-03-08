//Variables globales 
const d = document;
let nameInput = d.querySelector("#productos-select");
let priceInput = d.querySelector("#precio-pro");
let stockInput = d.querySelector("#stock-pro");
let descriptionInput = d.querySelector("#des-pro");
let image = d.querySelector("#imagen-pro");
let btnCreate = d.querySelector(".btn-create");
let productUpdate;
let nameUser = d.querySelector("#nombre-usuario");
let btnLogout = d.querySelector("#btnLogout");

//funcion poner el nombre del usuario
let getUser = () => {
    let user = JSON.parse(localStorage.getItem("userLogin"));
    nameUser.textContent = user.rol;
};

//evento para el evento de logout
btnLogout.addEventListener("click", () => {
    localStorage.removeItem("userLogin")
    location.href = "login.html"
});

//Evento al boton del formulario
btnCreate.addEventListener("click", () => {
    // alert("Producto: " + nameInput.value)
    let dataProduct = getDataProduct();
    sendDataProduct(dataProduct);
});

//Evento al navegador para comprobar si recargo la pagina
d.addEventListener("DOMContentLoaded", () => {
    getUser();
    productUpdate = JSON.parse(localStorage.getItem("productEdit"));
    if (productUpdate != null) {
        updateDataProduct();
    }
})

//Funcion para validar formulario y optener los datos del formulario
let getDataProduct = () => {
    //Validar formulario
    let product;
    if (nameInput.value && priceInput.value && stockInput.value && descriptionInput.value && image.src) {
        product = {
            nombre: nameInput.value,
            descripcion: descriptionInput.value,
            precio: priceInput.value,
            stock: stockInput.value,
            imagen: image.src
        }
        priceInput.value = "";
        descriptionInput.value = "";
        stockInput.value = "";
        image.src = "https://m.media-amazon.com/images/I/61XV8PihCwL._SY250_.jpg";
        console.log(product);

    } else {
        alert("Todos los campos son obligatorios")
    }

    return product;
};


//Funcion para recibir los datos y realizar la peticion al servidor
let sendDataProduct = async (data) => {
    let url = "http://localhost:3000/api/productos"
    try {
        let respuesta = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        if (respuesta.status === 406) {
            alert("Los datos enviados no son admitidos")
        } else {
            let message = await respuesta.json();
            alert(message.message)
            location.href = "listado-pro.html";
        }


    } catch (error) {
        console.log(error);
    }

};

//Funcion para editar el producto
let updateDataProduct = () => {
    //Agregar datos a editar en los campos del formulario
    nameInput.value = productUpdate.nombre;
    priceInput.value = productUpdate.precio;
    stockInput.value = productUpdate.stock;
    descriptionInput.value = productUpdate.descripcion;
    image.src = productUpdate.imagen;

    //Alternar el boton de crear y editar
    let btnEdit = d.querySelector(".btn-update");
    btnCreate.classList.toggle("d-none");
    btnEdit.classList.toggle("d-none");
    let product;

    //Agregar evento al boton editar
    btnEdit.addEventListener("click", () => {
        product = {
            id: productUpdate.id,
            nombre: nameInput.value,
            descripcion: descriptionInput.value,
            precio: priceInput.value,
            stock: stockInput.value,
            imagen: image.src
        }
        //Borrar la informacion de localstorage
        localStorage.removeItem("productEdit");
        //Pasar los datos del producto a una nueva funcion
        sendUpdateProduct(product);
    })
};

//Funcion para realizar la peticion al servidor
let sendUpdateProduct = async (pro) => {
    let url = `http://localhost:3000/api/productos/${pro.id}`
    try {
        let respuesta = await fetch(url, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(pro)
        });

        if (respuesta.status === 406) {
            alert("Los datos enviados no son admitidos")
        } else {
            let message = await respuesta.json();
            alert(message.message)
            location.href = "listado-pro.html";
        }


    } catch (error) {
        console.log(error);
    }
}