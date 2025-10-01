// Aguarda o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', function() {
    
    // Inicialização de todos os componentes
    initializeProposalCarousel();
    initializeIndicatorsCarousel();
    initializePrincipiosCarousel();
    initializeDepoimentosCarousel();
    initializeForm?.();
    initializeAnimations?.();
    initializeSmoothScroll?.();
    initializeVideoPlayer?.();
    
    // ===============================
    // Carrossel "Nossa Proposta"
    // ===============================
    function initializeProposalCarousel() {
        const track = document.querySelector('.proposal .carousel-track');
        if (!track) return;

        const cards = track.children;
        const visible = 3; // Mostrar 3 cards por vez
        let currentIndex = 0;
        let direction = 1; // 1 para frente, -1 para trás
        let isAnimating = false;

        function showCards(index) {
            if (isAnimating) return;
            isAnimating = true;
            
            // Calcular o deslocamento baseado no índice
            const movePercentage = (index * 25); // 25% por card (4 cards total)
            track.style.transform = `translateX(-${movePercentage}%)`;
            currentIndex = index;
            
            setTimeout(() => {
                isAnimating = false;
            }, 2000);
        }

        function nextCard() {
            if (isAnimating) return;
            
            const maxIndex = cards.length - visible; // Máximo de 1 (4 cards - 3 visíveis)
            
            if (direction === 1) {
                // Movendo para frente
                if (currentIndex >= maxIndex) {
                    direction = -1; // Inverter direção
                } else {
                    currentIndex++;
                }
            } else {
                // Movendo para trás
                if (currentIndex <= 0) {
                    direction = 1; // Inverter direção
                } else {
                    currentIndex--;
                }
            }
            
            showCards(currentIndex);
        }

        setInterval(nextCard, 3000); // Intervalo mais lento
        showCards(0);
    }

    // ===============================
    // Carrossel "Nossos Indicadores"
    // ===============================
    function initializeIndicatorsCarousel() {
        const track = document.querySelector('.indicators-carousel .carousel-track');
        if (!track) return;

        const cards = track.children;
        const visible = 1; // Mostrar 1 card por vez
        let currentIndex = 0;
        let direction = 1; // 1 para frente, -1 para trás
        let isAnimating = false;

        function showCards(index) {
            if (isAnimating) return;
            isAnimating = true;
            
            // Calcular o deslocamento baseado no índice
            // Com 6 cards total e mostrando 1 por vez, temos 6 posições (0, 1, 2, 3, 4, 5)
            const movePercentage = (index * 100) / 6; // Dividir por 6 cards individuais
            track.style.transform = `translateX(-${movePercentage}%)`;
            currentIndex = index;
            
            setTimeout(() => {
                isAnimating = false;
            }, 2000);
        }

        function nextCard() {
            if (isAnimating) return;
            
            const maxIndex = cards.length - 1; // Índice máximo é 5 (0, 1, 2, 3, 4, 5)
            
            if (direction === 1) {
                // Movendo para frente
                if (currentIndex >= maxIndex) {
                    direction = -1; // Inverter direção
                } else {
                    currentIndex++;
                }
            } else {
                // Movendo para trás
                if (currentIndex <= 0) {
                    direction = 1; // Inverter direção
                } else {
                    currentIndex--;
                }
            }
            
            showCards(currentIndex);
        }

        setInterval(nextCard, 3000); // Intervalo mais lento
        showCards(0);
    }

    // ===============================
    // Carrossel "Educação por Princípios"
    // ===============================
    function initializePrincipiosCarousel() {
        const track = document.querySelector('.principles .carousel-track');
        if (!track) return;

        const cards = track.children;
        const visible = 3;
        let currentIndex = 0;

        function showCards(index) {
            const percent = 100 / visible;
            track.style.transform = `translateX(-${index * percent}%)`;
            currentIndex = index;
        }

        function nextCard() {
            const maxIndex = cards.length - visible;
            const nextIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
            showCards(nextIndex);
        }

        setInterval(nextCard, 4000);
        showCards(0);
    }

    // ===============================
    // Carrossel "O que as famílias dizem"
    // ===============================
    /* function initializeDepoimentosCarousel() {
        const track = document.querySelector('.testimonials .carousel-track');
        if (!track) return;

        const cards = track.children;
        const visible = 3;
        let currentIndex = 0;

        function showCards(index) {
            const percent = 100 / visible;
            track.style.transform = `translateX(-${index * percent}%)`;
            currentIndex = index;
        }

        function nextCard() {
            const maxIndex = cards.length - visible;
            const nextIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
            showCards(nextIndex);
        }

        setInterval(nextCard, 5000);
        showCards(0);
    }

    // ===============================
    // Sistema de notificações
    // ===============================
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            max-width: 300px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        `;
        
        const colors = {
            success: '#4CAF50',
            error: '#f44336',
            info: '#2196F3',
            warning: '#FF9800'
        };
        
        notification.style.backgroundColor = colors[type] || colors.info;
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => { notification.style.transform = 'translateX(0)'; }, 100);
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }, 4000);
    }

    // ===============================
    // Efeitos de Parallax
    // ===============================
    function initializeParallax() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.hero-background, .international-image, .tour-image');
            parallaxElements.forEach(el => el.style.transform = `translateY(${scrolled * 0.5}px)`);
        });
    }
    initializeParallax();

    // ===============================
    // Lazy loading para imagens de fundo
    // ===============================
    function initializeLazyLoading() {
        const lazyElements = document.querySelectorAll('[data-bg]');
        const lazyObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    el.style.backgroundImage = `url(${el.dataset.bg})`;
                    lazyObserver.unobserve(el);
                }
            });
        });
        lazyElements.forEach(el => lazyObserver.observe(el));
    }
    initializeLazyLoading();

    // ===============================
    // Acessibilidade (teclado)
    // ===============================
    function initializeAccessibility() {
        document.addEventListener('keydown', e => {
            if (e.key === 'Tab') document.body.classList.add('keyboard-navigation');
        });
        document.addEventListener('mousedown', () => document.body.classList.remove('keyboard-navigation'));
        const style = document.createElement('style');
        style.textContent = `.keyboard-navigation *:focus { outline: 2px solid #00BCD4 !important; outline-offset: 2px !important; }`;
        document.head.appendChild(style);
    }
    initializeAccessibility();

    // ===============================
    // Preloader
    // ===============================
    function hidePreloader() {
        const preloader = document.querySelector('.preloader');
        if (preloader) {
            preloader.style.opacity = '0';
            setTimeout(() => { preloader.style.display = 'none'; }, 300);
        }
    }
    window.addEventListener('load', hidePreloader);

    console.log('🎓 Landing Page carregada com sucesso!');
});

// ===============================
// Animação de pulo para ícones de atividades
// ===============================
function initializeActivityIconAnimations() {
    const activityIcons = document.querySelectorAll('.activity-icon');
    activityIcons.forEach((icon, index) => {
        icon.style.animationDelay = `${index * 0.2}s`;
        icon.classList.add('bounce-animation');
    });
}
initializeActivityIconAnimations();