
// Seleciona os elementos do site
const topbar = document.getElementById("topbar");
const backTop = document.getElementById("backTop");

// Animação dos elementos ao descer a página
const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");

            // Para de observar depois que o elemento aparece
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.14
});

// Seleciona todos os elementos que possuem a classe reveal
const elementos = document.querySelectorAll(".reveal");

// Ativa a observação de cada elemento
elementos.forEach((elemento) => {
    observer.observe(elemento);
});


// Efeitos durante a rolagem da página
window.addEventListener("scroll", () => {

    // Altera o cabeçalho quando descer a página
    if (window.scrollY > 30) {
        topbar.classList.add("scrolled");
    } else {
        topbar.classList.remove("scrolled");
    }

    // Mostra o botão de voltar ao topo
    if (window.scrollY > 450) {
        backTop.classList.add("show");
    } else {
        backTop.classList.remove("show");
    }

});



backTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
