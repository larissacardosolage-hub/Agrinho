// 1. Efeito do Cursor de Drone
const droneCursor = document.getElementById('drone-cursor');

document.addEventListener('mousemove', (e) => {
    // Faz o drone seguir as coordenadas X e Y do mouse
    droneCursor.style.left = e.clientX + 'px';
    droneCursor.style.top = e.clientY + 'px';
});

// 2. Animação ao rolar a página (Intersection Observer)
const elementosParaAnimar = document.querySelectorAll('.hidden');

const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add('show'); // Ativa a animação do CSS
        }
    });
}, {
    threshold: 0.15 // Dispara quando 15% do elemento aparece na tela
});

// Aplica o observador em todas as seções que têm a classe 'hidden'
elementosParaAnimar.forEach((elemento) => observador.observe(elemento));