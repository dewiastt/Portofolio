function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');

    if (!mobileMenuBtn || !navMenu) return;

    function toggleMobileMenu() {
        const isMobileMenuOpen = navMenu.style.display === 'flex' && navMenu.style.flexDirection === 'column';
        
        if (isMobileMenuOpen) {
            Object.assign(navMenu.style, {
                display: 'flex',
                flexDirection: 'row',
                position: 'static',
                background: 'transparent',
                padding: '0',
                boxShadow: 'none'
            });
        } else {
            Object.assign(navMenu.style, {
                display: 'flex',
                flexDirection: 'column',
                position: 'absolute',
                top: '100%',
                left: '0',
                right: '0',
                background: 'rgba(255, 255, 255, 0.95)',
                padding: '20px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                backdropFilter: 'blur(10px)'
            });
        }
    }

    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
}

function initResponsiveMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');

    if (!mobileMenuBtn || !navMenu) return;

    function handleResize() {
        if (window.innerWidth >= 768) {
            Object.assign(navMenu.style, {
                display: 'flex',
                flexDirection: 'row',
                position: 'static',
                background: 'transparent',
                padding: '0',
                boxShadow: 'none'
            });
            mobileMenuBtn.style.display = 'none';
        } else {
            navMenu.style.display = 'none';
            mobileMenuBtn.style.display = 'block';
        }
    }

    window.addEventListener('resize', handleResize);
    handleResize(); 
}

function initFormSubmission() {
    const form = document.querySelector('form');
    if (!form) return;

    form.addEventListener('submit', function(event) {
        event.preventDefault();
        const formData = new FormData(event.target);
        const data = Object.fromEntries(formData);
        alert('Thank you for your message! I will get back to you soon.');
        event.target.reset();
    });
}

function initNavbarScrollEffect() {
    const nav = document.querySelector('nav');
    if (!nav) return;

    window.addEventListener('scroll', function() {
        nav.style.background = window.scrollY > 50 
            ? 'rgba(255, 255, 255, 0.98)' 
            : 'rgba(255, 255, 255, 0.95)';
        nav.style.boxShadow = window.scrollY > 50 
            ? '0 2px 30px rgba(0,0,0,0.15)' 
            : '0 2px 20px rgba(0,0,0,0.1)';
    });
}

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                Object.assign(entry.target.style, {
                    opacity: '1',
                    transform: 'translateY(0)'
                });
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
}
document.addEventListener('DOMContentLoaded', () => {
    initSmoothScrolling();
    initMobileMenu();
    initResponsiveMenu();
    initFormSubmission();
    initNavbarScrollEffect();
    initScrollAnimations();
});