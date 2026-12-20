let participante = {
    imagen: "imagen1.webp",
    puntuacion: 0
};

let participante2 = {
    imagen: "imagen2.webp",
    puntuacion: 0
};

let participante3 = {
    imagen: "imagen3.webp",
    puntuacion: 0
};

let participante4 = {
    imagen: "prepepipes.webp",
    puntuacion: 0
};

let participantes = [
    participante,
    participante2,
    participante3,
    participante4
];

let imagen1 = document.getElementById("imagenA");
let imagen2 = document.getElementById("imagenB");
let puntuacionA = document.getElementById("puntuacionA");
let puntuacionB = document.getElementById("puntuacionB")
let ciclo = 0;
let seleccionado1;
let seleccionado2;

setInterval(() => {

    seleccionado1 = participantes[ciclo];

    seleccionado2 = participantes[(ciclo + 1) % participantes.length];

    imagen1.src = seleccionado1.imagen;
    imagen2.src = seleccionado2.imagen;
    ciclo = (ciclo + 2) % participantes.length;
    puntuacionA.textContent = seleccionado1.puntuacion
    puntuacionB.textContent = seleccionado2.puntuacion
}, 2000);
  
imagen1.addEventListener("click", () => {

    seleccionado1.puntuacion++;
    puntuacionA.textContent = seleccionado1.puntuacion;
})

imagen2.addEventListener("click", () => {
    seleccionado2.puntuacion++;
    puntuacionB.textContent = seleccionado2.puntuacion




})
