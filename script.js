
const links = document.querySelectorAll(".menu a");

links.forEach(link => {

    link.addEventListener("click", () => {

        links.forEach(item => {
            item.classList.remove("ativo");
        });

        link.classList.add("ativo");

    });

});

const cards = document.querySelectorAll(".projeto-card");

const observador = new IntersectionObserver((entradas) => {

    entradas.forEach((entrada) => {

        if (entrada.isIntersecting) {
            entrada.target.classList.add("aparecer");

            observador.unobserve(entrada.target);
        }

    });

}, {
    threshold: 0.15
});

cards.forEach((card) => {
    observador.observe(card);
});
