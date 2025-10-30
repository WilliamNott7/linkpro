
document.addEventListener('DOMContentLoaded', function() {
    const slider = document.querySelector('.slider');
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.nav-dot');
    const prevBtn = document.querySelector('.slider-arrow.prev');
    const nextBtn = document.querySelector('.slider-arrow.next');
    const currentSlideEl = document.getElementById('current-slide');
    const totalSlidesEl = document.getElementById('total-slides');
   
    let currentSlide = 0;
    const totalSlides = slides.length;
   
    // Atualiza indicadores
    totalSlidesEl.textContent = totalSlides;
   
    // Função para atualizar o slide ativo
    function updateSlide(index) {
        // Remove classe active de todos os slides e dots
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
       
        // Atualiza slide atual
        currentSlide = index;
       
        // Adiciona classe active ao slide e dot atual
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
       
        // Move o slider
        slider.style.transform = `translateX(-${currentSlide * 100}%)`;

         // Atualiza indicador numérico
         currentSlideEl.textContent = currentSlide + 1;
    }
   
    // Event listeners para os dots
    dots.forEach(dot => {
        dot.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            updateSlide(index);
        });
    });
   
    // Event listeners para as setas
    prevBtn.addEventListener('click', function() {
        const newIndex = currentSlide === 0 ? totalSlides - 1 : currentSlide - 1;
        updateSlide(newIndex);
    });
   
    nextBtn.addEventListener('click', function() {
        const newIndex = currentSlide === totalSlides - 1 ? 0 : currentSlide + 1;
        updateSlide(newIndex);
    });
   
    // Navegação por teclado
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft') {
            const newIndex = currentSlide === 0 ? totalSlides - 1 : currentSlide - 1;
            updateSlide(newIndex);
        } else if (e.key === 'ArrowRight') {
            const newIndex = currentSlide === totalSlides - 1 ? 0 : currentSlide + 1;
            updateSlide(newIndex);
        }
    });
   
    // Auto-play (opcional - descomente se quiser)
    /*
    setInterval(function() {
        const newIndex = currentSlide === totalSlides - 1 ? 0 : currentSlide + 1;
        updateSlide(newIndex);
    }, 5000);
    */
   
    // Efeito de hover nos cards
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
    card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});

