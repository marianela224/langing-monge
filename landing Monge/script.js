document.addEventListener('DOMContentLoaded', () => {
    const heroContainer = document.querySelector('.hero-container');
    const bgImage = document.querySelector('.bg-image');
    const heroContent = document.querySelector('.hero-content');
    const scrollIndicator = document.querySelector('.scroll-indicator');

    // Manejador del evento de scroll
    window.addEventListener('scroll', () => {
        // Obtenemos el rectángulo del heroContainer relativo al viewport
        const rect = heroContainer.getBoundingClientRect();
        
        // Calculamos cuánto hemos scrolleado DENTRO del contenedor
        // rect.top va desde 0 hasta números negativos
        const scrollOffset = Math.abs(Math.min(0, rect.top));
        
        // Calculamos el espacio total de scroll disponible dentro del contenedor
        const maxScroll = rect.height - window.innerHeight;
        
        // Progreso de 0 a 1
        let progress = 0;
        if (maxScroll > 0) {
            progress = Math.min(1, Math.max(0, scrollOffset / maxScroll));
        }

        // 1. Difuminar el fondo progresivamente (0 a 15px de blur, oscureciendo un poco más)
        const blurValue = progress * 15;
        const brightnessValue = 1 - (progress * 0.4); // Baja del 100% al 60%
        bgImage.style.filter = `blur(${blurValue}px) brightness(${brightnessValue})`;

        // 2. Mostrar el subtítulo y el botón cuando el progreso pase un cierto umbral
        if (progress > 0.05) { // Umbral más bajo para que aparezca antes
            heroContent.classList.add('scrolled');
            scrollIndicator.style.opacity = '0';
        } else {
            // Ya no removemos 'scrolled' para que el texto principal y el botón 
            // NUNCA desaparezcan al volver a subir a la cima de la página.
            scrollIndicator.style.opacity = '0.8';
        }
    });
    
    // Disparar una vez al inicio por si la página se carga ya con algo de scroll
    window.dispatchEvent(new Event('scroll'));

    // --- Animación de la Barra de Confianza al hacer scroll ---
    const trustBar = document.querySelector('.trust-bar');
    
    // Usamos IntersectionObserver para detectar cuando la sección entra en pantalla
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2 // Se activa cuando el 20% de la barra es visible
    };

    const trustObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Añadimos la clase visible para disparar las animaciones CSS
                entry.target.classList.add('visible');
                // Dejamos de observar una vez que ya apareció
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    if (trustBar) {
        trustObserver.observe(trustBar);
    }

    // --- Animación de Textos en Servicios, Trabajos Realizados, Testimonios y Contacto ---
    const animatedSections = [
        document.querySelector('.services-section'),
        document.querySelector('.portfolio-section'),
        document.querySelector('.testimonials-section'),
        document.querySelector('.contact-section')
    ];
    
    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            } else {
                // Al quitar la clase cuando sale de la pantalla, garantizamos que el efecto 
                // se vuelva a ejecutar cada vez que el usuario suba o baje.
                entry.target.classList.remove('visible');
            }
        });
    }, { threshold: 0.15 });
    
    animatedSections.forEach(section => {
        if (section) sectionObserver.observe(section);
    });

    // --- Lógica del Slider de la Galería Horizontal ---
    const gallery = document.querySelector('.portfolio-gallery');
    const slider = document.querySelector('.gallery-slider');

    if (gallery && slider) {
        // Cuando movemos el slider, hacemos scroll en la galería
        slider.addEventListener('input', (e) => {
            const maxScrollLeft = gallery.scrollWidth - gallery.clientWidth;
            const scrollPos = (e.target.value / 100) * maxScrollLeft;
            gallery.scrollLeft = scrollPos;
        });

        // Cuando hacemos scroll táctil o con rueda en la galería, actualizamos el slider
        gallery.addEventListener('scroll', () => {
            const maxScrollLeft = gallery.scrollWidth - gallery.clientWidth;
            if (maxScrollLeft > 0) {
                const scrollPercentage = (gallery.scrollLeft / maxScrollLeft) * 100;
                slider.value = scrollPercentage;
            }
        });
    }
});
