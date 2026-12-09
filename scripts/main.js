 

// Cambiar el título de la página
const myHeading = document.querySelector("#titulo");
myHeading.textContent = "Hello world!";

// Lista de tareas
const listItems = document.querySelectorAll("li");

function toggleDone(e) {
    e.target.classList.toggle("done");
}

listItems.forEach((item) => {
    item.addEventListener("click", toggleDone);
});

// Cambiador de imágenes
// Cambiador de imágenes
const myImage = document.querySelector("#imagen");

myImage.addEventListener("click", () => {
    const mySrc = myImage.getAttribute("src");

    if (mySrc === "images/image1.jpeg") {
        myImage.setAttribute("src", "images/image2.jpeg");
    } else {
        myImage.setAttribute("src", "images/image1.jpeg");
    }
});

// Mensaje de bienvenida personalizado
const myButton = document.querySelector("#cambiarNombre");
const myMessage = document.querySelector("#mensaje");

function setUserName() {
    const myName = prompt("Por favor, introduce tu nombre.");

    if (!myName || !myName.trim()) {
        alert("Tienes que introducir un nombre.");
        return;
    }

    localStorage.setItem("name", myName.trim());

    myMessage.textContent = "Mozilla is cool, " + myName.trim();
}

// Comprobar si ya existe un nombre guardado
const storedName = localStorage.getItem("name");

if (storedName) {
    myMessage.textContent = "Mozilla is cool, " + storedName;
} else {
    setUserName();
}

// Cambiar el nombre al pulsar el botón
myButton.addEventListener("click", () => {
    setUserName();
});
