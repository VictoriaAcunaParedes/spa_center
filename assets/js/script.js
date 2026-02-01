// ---Registro de usuarios---
const usuarios = [
    {nombre: "victoria", password: "1234", correo: "victoria@gmail.com"},
    {nombre: "pascual", password: "5678", correo: "pascual@gmail.com"},
    {nombre: "maite", password: "abcd" , correo: "maite@gmail.com"},
    {nombre: "cesar", password: "efgh", correo: "cesar@gmail.com"},
    {nombre: "isabel", password: "4321", correo: "isabel@gmail.com"},
    {nombre: "ignacio", password: "dcba", correo: "ignacio@gmail.com"}
]

// ----Verificamos sesion activa ---
let usuarioActivo = localStorage.getItem("usuarioActivo");
if (usuarioActivo) {
    alert("Bienvenido nuevamente " + usuarioActivo);
}

// ---Login---
const formulario = document.getElementById("loginForm");

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    let usuarioIngresado = document.getElementById("usuario").value;
    let passwordIngresado = document.getElementById("password").value;
    let accesoCorrecto = false;

    // ---Validamos---
    for (let i = 0; i < usuarios.length; i++) {
        if (usuarios[i].nombre === usuarioIngresado &&
            usuarios[i].password === passwordIngresado) {
            accesoCorrecto = true;
            break;
        }
    }

    if (accesoCorrecto) {
        localStorage.setItem("usuarioActivo", usuarioIngresado);
        alert("Inicio de sesion correcto");
    } else {
        alert("Credenciales incorrectas, intentelo nuevamente.");
    }
})