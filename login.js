//Variables globales del formulario de login
const d = document;
userInput = d.querySelector("#usuarioForm");
passInput = d.querySelector("#contraForm");
btnLogin = d.querySelector(".btnLogin");

//Evento al boton del formulario
btnLogin.addEventListener("click", () => {
    //alert("Escribio: " + userInput.value)
    let dataForm = getData();
    sentData(dataForm);
});

// Funcion para validar el formulario
//optener datos del formulario

let getData = () => {
    //Validar formulario
    let user;
    if (userInput.value && passInput.value) {
        user = {
            usuario: userInput.value,
            contrasena: passInput.value
        }
        userInput.value = "";
        passInput.value = "";
    } else {
        alert("Los campos usuario y contraseña son obligatorios")
    }
    console.log(user);
    return user;
};

//Funcion para recibir los datos y realizar la peticion al servidor
let sentData = async (data) => {
    let url = "http://localhost:3000/api/login"
    try {
        let respuesta = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        if (respuesta.status === 401) {
            alert("El usuario y la contraseña es incorrectas")
        } else {
            let userLogin = await respuesta.json();
            alert(`Bienvenido ${userLogin.nombre} redirigiendo al dashboard`)
            // console.log(userLogin);
            
            //Guardar datos en localStorage
            localStorage.setItem ("userLogin", JSON.stringify(userLogin))
            location.href = "index.html";
            // console.log(userLogin);
            
        }


    } catch (error) {
        console.log(error);

    }

};