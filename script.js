document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.fade-in-section');

    // Se não houver seções para animar, o script para aqui.
    if (sections.length === 0) {
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // Quando a seção entra na tela (isIntersecting)
            if (entry.isIntersecting) {
                // Adiciona a classe que torna a seção visível
                entry.target.classList.add('is-visible');
                // Para de "observar" a seção para não repetir a animação
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1 // A animação começa quando 10% da seção estiver visível
    });

    // Pede ao observador para observar cada uma das seções
    sections.forEach(section => {
        observer.observe(section);
    });
});