document.addEventListener('DOMContentLoaded', () => {
    // Плавное появление элементов при прокрутке
    const fadeElements = document.querySelectorAll('.fade-in');

    const fadeInOnScroll = () => {
        fadeElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            // Если элемент появился в зоне видимости (с отступом 50px)
            if (elementTop < windowHeight - 50) {
                el.classList.add('visible');
            }
        });
    };

    // Запускаем при загрузке
    fadeInOnScroll();

    // И при прокрутке
    window.addEventListener('scroll', fadeInOnScroll);

    // Плавная прокрутка для якорных ссылок (если браузер не поддерживает scroll-behavior)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    console.log('Сайт REVERIE готов. Добро пожаловать в мир звука.');
});