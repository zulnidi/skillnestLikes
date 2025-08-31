'use strict';

// Selecciona todos los botones de like y los contadores de cada post
const likeButtons = document.querySelectorAll('.like-button');
const likeCounters = document.querySelectorAll('.likes-count');

// Cada post tendrá su propio contador independiente
let likes = [0, 0, 0];

// Recorremos cada botón y le asignamos su funcionalidad
likeButtons.forEach((button, index) => {
    button.addEventListener('click', () => {
        likes[index]++;
        likeCounters[index].textContent = `${likes[index]} like(s)`;
    });
});
