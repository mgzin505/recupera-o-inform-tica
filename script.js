// 1. Efeito do Botão
document.getElementById('btn-alerta').addEventListener('click', function() {
    alert('A água ferveu! O bolo está pronto. Bom apetite! ☕🍰');
});

// 2. Animação de Surgimento (Fade-in on scroll)
// Seleciona todos os elementos que têm a classe 'hidden'
const elementosOcultos = document.querySelectorAll('.hidden');

// Cria o "Observador"
const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        // Se o elemento entrou na tela
        if (entrada.isIntersecting) {
            entrada.target.classList.add('show');
            // Opcional: descomente a linha abaixo se quiser que a animação aconteça apenas uma vez
            // observador.unobserve(entrada.target);
        } else {
            // Remove a classe se sair da tela (faz a animação repetir ao rolar para cima e para baixo)
            entrada.target.classList.remove('show');
        }
    });
}, {
    threshold: 0.1 // O efeito dispara quando 10% do elemento aparece na tela
});

// Pede para o observador vigiar cada um dos elementos ocultos
elementosOcultos.forEach((elemento) => {
    observador.observe(elemento);
});