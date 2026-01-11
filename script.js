// Registrar ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Estado del tema
let isDarkMode = localStorage.getItem('theme') === 'dark';

// Inicializar tema
function initTheme() {
    const html = document.documentElement;
    const preloader = document.getElementById('preloader');
    
    if (isDarkMode) {
        html.setAttribute('data-theme', 'dark');
        updateThemeIcon(true);
    } else {
        html.setAttribute('data-theme', 'light');
        updateThemeIcon(false);
    }
    
    // Aplicar tema al preloader
    if (preloader) {
        preloader.setAttribute('data-theme', html.getAttribute('data-theme'));
    }
}

// Actualizar icono del tema
function updateThemeIcon(darkMode) {
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        const icon = themeToggle.querySelector('i');
        if (icon) {
            icon.className = darkMode ? 'bx bx-moon' : 'bx bx-sun';
        }
    }
}

// Toggle tema
function toggleTheme() {
    const html = document.documentElement;
    const preloader = document.getElementById('preloader');
    
    isDarkMode = !isDarkMode;
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    
    html.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
    
    if (preloader) {
        preloader.setAttribute('data-theme', html.getAttribute('data-theme'));
    }
    
    updateThemeIcon(isDarkMode);
}

// Preloader optimizado
function initPreloader() {
    const preloader = document.getElementById('preloader');
    
    if (!preloader) {
        initAnimations();
        return;
    }
    
    // Esperar solo hasta que la página esté lista
    function hidePreloader() {
        if (document.readyState === 'complete') {
            // Página completamente cargada, ocultar preloader inmediatamente
            gsap.to(preloader, {
                opacity: 0,
                duration: 0.3,
                onComplete: () => {
                    preloader.classList.add('hidden');
                    initAnimations();
                }
            });
        } else {
            // Esperar máximo 500ms o hasta que todo esté cargado
            window.addEventListener('load', hidePreloader);
            setTimeout(() => {
                if (!preloader.classList.contains('hidden')) {
                    hidePreloader();
                }
            }, 500);
        }
    }
    
    // Iniciar el proceso
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', hidePreloader);
    } else {
        hidePreloader();
    }
}

// Navegación
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (!navbar) return;
    
    // Scroll handler
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
    
    // Nav toggle móvil
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
    
    // Cerrar menú al hacer clic en un enlace
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// Parallax effect
function initParallax() {
    const parallaxElements = document.querySelectorAll('.parallax');
    
    parallaxElements.forEach(element => {
        const speed = parseFloat(element.getAttribute('data-speed')) || 0.5;
        
        gsap.to(element, {
            yPercent: -50 * speed,
            ease: 'none',
            scrollTrigger: {
                trigger: element,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            }
        });
    });
}

// Animaciones de cards y elementos - optimizado
function initAnimations() {
    // Asegurar que GSAP esté disponible
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
        // Si GSAP no está disponible, mostrar todo inmediatamente
        document.querySelectorAll('.card, .about-text, .gallery-item, .contact-info, .contact-form').forEach(el => {
            el.style.opacity = '1';
            el.classList.add('visible');
        });
        return;
    }
    
    // Animación de cards - optimizada
    const cards = document.querySelectorAll('.card[data-animation]');
    
    cards.forEach((card, index) => {
        // Mostrar inmediatamente si está en viewport
        const rect = card.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isVisible) {
            card.classList.add('visible', 'gsap-animated');
            card.style.opacity = '1';
        } else {
            gsap.from(card, {
                opacity: 0,
                y: 30,
                duration: 0.6,
                delay: index * 0.05,
                scrollTrigger: {
                    trigger: card,
                    start: 'top 90%',
                    toggleActions: 'play none none none',
                    once: true
                },
                onComplete: () => {
                    card.classList.add('visible', 'gsap-animated');
                }
            });
        }
        
        // Fallback: mostrar después de 1 segundo si GSAP falla
        setTimeout(() => {
            if (!card.classList.contains('visible')) {
                card.classList.add('visible');
                card.style.opacity = '1';
            }
        }, 1000);
    });
    
    // Animación de elementos about - optimizada
    const aboutText = document.querySelector('.about-text');
    if (aboutText) {
        const rect = aboutText.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isVisible) {
            aboutText.classList.add('visible', 'gsap-animated');
            aboutText.style.opacity = '1';
        } else {
            gsap.from(aboutText, {
                opacity: 0,
                x: -30,
                duration: 0.7,
                scrollTrigger: {
                    trigger: aboutText,
                    start: 'top 85%',
                    toggleActions: 'play none none none',
                    once: true
                },
                onComplete: () => {
                    aboutText.classList.add('visible', 'gsap-animated');
                }
            });
        }
        
        // Fallback: mostrar después de 1 segundo
        setTimeout(() => {
            if (!aboutText.classList.contains('visible')) {
                aboutText.classList.add('visible');
                aboutText.style.opacity = '1';
            }
        }, 1000);
    }
    
    // Animación de galería - optimizada
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach((item, index) => {
        const rect = item.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        const animation = item.getAttribute('data-animation');
        
        if (isVisible) {
            item.classList.add('visible', 'gsap-animated');
            item.style.opacity = '1';
        } else {
            if (animation === 'scale') {
                gsap.from(item, {
                    opacity: 0,
                    scale: 0.95,
                    duration: 0.5,
                    delay: index * 0.05,
                    scrollTrigger: {
                        trigger: item,
                        start: 'top 90%',
                        toggleActions: 'play none none none',
                        once: true
                    },
                    onComplete: () => {
                        item.classList.add('visible', 'gsap-animated');
                    }
                });
            } else {
                gsap.from(item, {
                    opacity: 0,
                    y: 20,
                    duration: 0.5,
                    delay: index * 0.05,
                    scrollTrigger: {
                        trigger: item,
                        start: 'top 90%',
                        toggleActions: 'play none none none',
                        once: true
                    },
                    onComplete: () => {
                        item.classList.add('visible', 'gsap-animated');
                    }
                });
            }
        }
        
        // Fallback: mostrar después de 1 segundo
        setTimeout(() => {
            if (!item.classList.contains('visible')) {
                item.classList.add('visible');
                item.style.opacity = '1';
            }
        }, 1000);
    });
    
    // Animación de contacto - optimizada
    const contactInfo = document.querySelector('.contact-info');
    const contactForm = document.querySelector('.contact-form');
    
    if (contactInfo) {
        const rect = contactInfo.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isVisible) {
            contactInfo.classList.add('visible', 'gsap-animated');
            contactInfo.style.opacity = '1';
        } else {
            gsap.from(contactInfo, {
                opacity: 0,
                x: -30,
                duration: 0.6,
                scrollTrigger: {
                    trigger: contactInfo,
                    start: 'top 85%',
                    toggleActions: 'play none none none',
                    once: true
                },
                onComplete: () => {
                    contactInfo.classList.add('visible', 'gsap-animated');
                }
            });
        }
        
        setTimeout(() => {
            if (!contactInfo.classList.contains('visible')) {
                contactInfo.classList.add('visible');
                contactInfo.style.opacity = '1';
            }
        }, 1000);
    }
    
    if (contactForm) {
        const rect = contactForm.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isVisible) {
            contactForm.classList.add('visible', 'gsap-animated');
            contactForm.style.opacity = '1';
        } else {
            gsap.from(contactForm, {
                opacity: 0,
                x: 30,
                duration: 0.6,
                scrollTrigger: {
                    trigger: contactForm,
                    start: 'top 85%',
                    toggleActions: 'play none none none',
                    once: true
                },
                onComplete: () => {
                    contactForm.classList.add('visible', 'gsap-animated');
                }
            });
        }
        
        setTimeout(() => {
            if (!contactForm.classList.contains('visible')) {
                contactForm.classList.add('visible');
                contactForm.style.opacity = '1';
            }
        }, 1000);
    }
    
    // Animación de secciones
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        gsap.from(section.querySelector('.section-header'), {
            opacity: 0,
            y: 30,
            duration: 0.8,
            scrollTrigger: {
                trigger: section,
                start: 'top 80%',
                toggleActions: 'play none none none'
            }
        });
    });
}

// Smooth scroll para enlaces de navegación
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            if (href === '#') return;
            
            e.preventDefault();
            
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Form handler
function initForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Animación de envío
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                submitBtn.textContent = '¡Enviado!';
                submitBtn.style.background = '#28a745';
                
                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.background = '';
                    contactForm.reset();
                }, 2000);
            }, 1000);
        });
    }
}

// Botón ordenar de las cards
function initCardButtons() {
    const orderButtons = document.querySelectorAll('.card .btn');
    
    orderButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const card = button.closest('.card');
            const cardTitle = card.querySelector('.card-title').textContent;
            
            // Animación de click
            gsap.to(button, {
                scale: 0.95,
                duration: 0.1,
                yoyo: true,
                repeat: 1,
                ease: 'power2.inOut'
            });
            
            // Simular orden (aquí puedes agregar tu lógica)
            console.log(`Ordenar: ${cardTitle}`);
            
            // Feedback visual
            button.textContent = '¡Agregado!';
            button.style.background = '#28a745';
            
            setTimeout(() => {
                button.textContent = 'Ordenar';
                button.style.background = '';
            }, 2000);
        });
    });
}

// Optimización de imágenes lazy loading
function initLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    observer.unobserve(img);
                }
            });
        });
        
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(img => imageObserver.observe(img));
    }
}

// Performance: Debounce para scroll
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Función para precargar imágenes críticas
function preloadCriticalImages() {
    const criticalImages = ['IMG/pizza1.jpg'];
    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// Inicialización optimizada
document.addEventListener('DOMContentLoaded', () => {
    // Marcar que JavaScript está habilitado
    document.documentElement.classList.add('js-enabled');
    
    // Precargar imagen crítica del hero
    preloadCriticalImages();
    
    // Inicializar tema primero
    initTheme();
    
    // Navegación (inmediata, no depende de nada)
    initNavbar();
    
    // Toggle de tema (inmediato)
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Smooth scroll (inmediato)
    initSmoothScroll();
    
    // Form handler (inmediato)
    initForm();
    
    // Card buttons (inmediato)
    initCardButtons();
    
    // Lazy loading (opcional, ya está en HTML)
    initLazyLoading();
    
    // Preloader (optimizado, se oculta rápido)
    initPreloader();
    
    // Parallax (se inicializa después, no crítico)
    setTimeout(() => {
        if (typeof ScrollTrigger !== 'undefined') {
            initParallax();
        }
    }, 200);
});

// Cuando todo esté cargado, asegurar que todo sea visible
window.addEventListener('load', () => {
    // Forzar visibilidad de todos los elementos
    document.querySelectorAll('.card, .about-text, .gallery-item, .contact-info, .contact-form').forEach(el => {
        if (el.style.opacity === '0' || !el.classList.contains('visible')) {
            el.style.opacity = '1';
            el.classList.add('visible');
        }
    });
    
    // Actualizar ScrollTrigger si está disponible
    if (typeof ScrollTrigger !== 'undefined') {
        ScrollTrigger.refresh();
    }
});

// Optimización de rendimiento
window.addEventListener('scroll', debounce(() => {
    // Aquí puedes agregar más lógica de scroll optimizada
}, 10));

// Manejo de redimensionamiento
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        ScrollTrigger.refresh();
    }, 250);
});
