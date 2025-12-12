// ===================================
// Smooth Scroll & Navigation
// ===================================
document.addEventListener('DOMContentLoaded', function () {

    // Navbar scroll effect
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));

            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===================================
    // Intersection Observer for Animations
    // ===================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all feature cards
    document.querySelectorAll('[data-animate]').forEach(element => {
        observer.observe(element);
    });

    // ===================================
    // Button Ripple Effect Enhancement
    // ===================================
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('mouseenter', function (e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            this.style.setProperty('--x', x + 'px');
            this.style.setProperty('--y', y + 'px');
        });
    });

    // ===================================
    // Parallax Effect for Hero
    // ===================================
    const heroGlow = document.querySelector('.hero-glow');

    window.addEventListener('mousemove', function (e) {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;

        if (heroGlow) {
            const moveX = (mouseX - 0.5) * 50;
            const moveY = (mouseY - 0.5) * 50;

            heroGlow.style.transform = `translate(calc(-50% + ${moveX}px), calc(-50% + ${moveY}px))`;
        }
    });

    // ===================================
    // Feature Cards Interactive Tilt
    // ===================================
    const featureCards = document.querySelectorAll('.feature-card');

    featureCards.forEach(card => {
        card.addEventListener('mousemove', function (e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });

        card.addEventListener('mouseleave', function () {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });

    // ===================================
    // Dual Particle System - Small Fast & Large Slow
    // ===================================

    // Small fast particles
    function createSmallParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle-small';

        const size = 2 + Math.random() * 2; // 2-4px

        particle.style.cssText = `
            position: fixed;
            width: ${size}px;
            height: ${size}px;
            background: rgba(255, 255, 255, 0.9);
            border-radius: 50%;
            pointer-events: none;
            z-index: 1;
            left: ${Math.random() * 100}vw;
            top: ${Math.random() * 100}vh;
            animation: floatFast ${3 + Math.random() * 4}s linear infinite;
            box-shadow: 
                0 0 ${size * 2}px rgba(255, 255, 255, 0.8),
                0 0 ${size * 3}px rgba(139, 92, 246, 0.5);
        `;

        document.body.appendChild(particle);

        setTimeout(() => {
            particle.remove();
        }, 10000);
    }

    // Large slow particles
    function createLargeParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle-large';

        const size = 5 + Math.random() * 4; // 5-9px

        particle.style.cssText = `
            position: fixed;
            width: ${size}px;
            height: ${size}px;
            background: rgba(255, 255, 255, 0.95);
            border-radius: 50%;
            pointer-events: none;
            z-index: 1;
            left: ${Math.random() * 100}vw;
            top: ${Math.random() * 100}vh;
            animation: floatSlow ${10 + Math.random() * 10}s linear infinite;
            box-shadow: 
                0 0 ${size * 3}px rgba(255, 255, 255, 0.9),
                0 0 ${size * 5}px rgba(139, 92, 246, 0.7),
                0 0 ${size * 8}px rgba(139, 92, 246, 0.4);
        `;

        document.body.appendChild(particle);

        setTimeout(() => {
            particle.remove();
        }, 25000);
    }

    // Add particle animations to CSS dynamically
    if (!document.querySelector('#particle-animation')) {
        const style = document.createElement('style');
        style.id = 'particle-animation';
        style.textContent = `
            @keyframes floatFast {
                0% {
                    transform: translateY(0) translateX(0) scale(1);
                    opacity: 0;
                }
                10% {
                    opacity: 1;
                }
                90% {
                    opacity: 1;
                }
                100% {
                    transform: translateY(-120vh) translateX(${Math.random() * 60 - 30}px) scale(0.5);
                    opacity: 0;
                }
            }
            
            @keyframes floatSlow {
                0% {
                    transform: translateY(0) translateX(0) scale(0.8);
                    opacity: 0;
                }
                15% {
                    opacity: 1;
                }
                85% {
                    opacity: 1;
                }
                100% {
                    transform: translateY(-100vh) translateX(${Math.random() * 40 - 20}px) scale(1.2);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    // Create small particles frequently (every 100ms)
    setInterval(createSmallParticle, 100);

    // Create large particles less frequently (every 400ms)
    setInterval(createLargeParticle, 400);

    // ===================================
    // Performance Optimization
    // ===================================
    let ticking = false;
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', function () {
        lastScrollY = window.scrollY;

        if (!ticking) {
            window.requestAnimationFrame(function () {
                // Parallax effect for background
                const scrolled = lastScrollY;
                const heroBackground = document.querySelector('.hero-background');

                if (heroBackground && scrolled < window.innerHeight) {
                    heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
                }

                ticking = false;
            });

            ticking = true;
        }
    });

    // ===================================
    // Console Easter Egg
    // ===================================
    console.log('%c🚀 Enertrack', 'font-size: 24px; font-weight: bold; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent;');
    console.log('%cBuilt with modern web technologies', 'font-size: 14px; color: #8b5cf6;');
    console.log('%cInterested in the code? Check out our GitHub!', 'font-size: 12px; color: #64748b;');

});

// ===================================
// Preload Optimization
// ===================================
window.addEventListener('load', function () {
    document.body.classList.add('loaded');

    // Add loaded class for any additional animations
    setTimeout(() => {
        document.querySelectorAll('.feature-card').forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '1';
            }, index * 100);
        });
    }, 300);
});
