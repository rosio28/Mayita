// script.js - ACTUALIZADO PARA SONIDO
document.addEventListener('DOMContentLoaded', function() {
    const videoIntro = document.getElementById('video-intro');
    const mainContent = document.getElementById('main-content');
    const introVideo = document.getElementById('intro-video');
    const skipButton = document.getElementById('skip-btn');
    const unmuteButton = document.getElementById('unmute-btn');

    // Configurar video
    introVideo.muted = true; // Empezar muteado (requerido para autoplay)
    introVideo.playsInline = true;
    
    // Intentar reproducir con sonido después de interacción del usuario
    let audioEnabled = false;

    // Botón para activar sonido
    unmuteButton.addEventListener('click', function() {
        if (!audioEnabled) {
            introVideo.muted = false;
            audioEnabled = true;
            this.innerHTML = '🔊 Sonido activado';
            this.classList.add('active');
        }
    });

    // Reproducir video (muteado inicialmente)
    const playPromise = introVideo.play();
    
    if (playPromise !== undefined) {
        playPromise.catch(error => {
            console.log('Autoplay prevenido, mostrando controles');
            // Si el autoplay falla, mostrar controles nativos
            introVideo.controls = true;
        });
    }

    // Permitir sonido después de cualquier interacción del usuario
    document.addEventListener('click', enableAudio, { once: true });
    document.addEventListener('touchstart', enableAudio, { once: true });

    function enableAudio() {
        if (!audioEnabled) {
            // Solo intentar activar sonido si el usuario ya interactuó
            introVideo.muted = false;
            audioEnabled = true;
            unmuteButton.innerHTML = '🔊 Sonido activado';
            unmuteButton.classList.add('active');
        }
    }

    // Saltar intro
    skipButton.addEventListener('click', showMainContent);

    // Mostrar contenido principal cuando termine el video
    introVideo.addEventListener('ended', showMainContent);

    // También permitir saltar con la tecla Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            showMainContent();
        }
    });

    function showMainContent() {
        introVideo.pause();
        videoIntro.style.display = 'none';
        mainContent.classList.remove('hidden');
        mainContent.classList.add('visible');
        
        setTimeout(initAnimations, 500);
    }

    // El resto del código de animaciones permanece igual...
    function initAnimations() {
        // (mantener todo el código de animaciones anterior)
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = `fadeInUp 0.6s ease-out both`;
                }
            });
        }, observerOptions);

        const animatedElements = document.querySelectorAll('.gallery-item, .message-card, .hobby-item, .leaf');
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            observer.observe(el);
        });

        // Resto del código de initAnimations...
        const achievements = document.querySelectorAll('.achievement');
        const modal = document.getElementById('memory-modal');
        const modalImage = document.getElementById('modal-image');
        const modalText = document.getElementById('modal-text');
        const closeModal = document.querySelector('.close-modal');

        achievements.forEach(achievement => {
            achievement.addEventListener('click', function() {
                const achievementText = this.getAttribute('data-achievement');
                modalText.textContent = achievementText;
                modal.style.display = 'block';
            });
        });

        const galleryItems = document.querySelectorAll('.gallery-item');
        galleryItems.forEach(item => {
            item.addEventListener('click', function() {
                const img = this.querySelector('img');
                if (img) {
                    modalImage.src = img.src;
                    modalImage.style.display = 'block';
                    modalText.textContent = this.querySelector('.gallery-caption').textContent;
                    modalText.style.display = 'block';
                    modal.style.display = 'block';
                }
            });
        });

        closeModal.addEventListener('click', function() {
            modal.style.display = 'none';
        });

        createFairyDust();
    }

    function createFairyDust() {
        const colors = ['#B76E79', '#D4AF37', '#E6E6FA', '#8FBC8F'];
        
        setInterval(() => {
            if (Math.random() > 0.8) {
                const dust = document.createElement('div');
                dust.style.cssText = `
                    position: fixed;
                    width: 4px;
                    height: 4px;
                    background: ${colors[Math.floor(Math.random() * colors.length)]};
                    border-radius: 50%;
                    top: -10px;
                    left: ${Math.random() * 100}vw;
                    pointer-events: none;
                    z-index: 100;
                    animation: fall linear forwards;
                `;
                
                document.body.appendChild(dust);
                
                setTimeout(() => {
                    dust.remove();
                }, 3000);
            }
        }, 800);
    }
});