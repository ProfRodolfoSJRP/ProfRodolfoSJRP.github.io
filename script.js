// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    initializeNavigation();
    initializeScrollAnimations();
    initializeCounters();
    initializeLoadingScreen();
});

// ==================== LOADING SCREEN ====================
function initializeLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    setTimeout(() => {
        loadingScreen.style.display = 'none';
    }, 2800);
}

// ==================== NAVIGATION ====================
function initializeNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Close menu when link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // Navbar background on scroll
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ==================== SCROLL ANIMATIONS ====================
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all cards and sections
    document.querySelectorAll('.attraction-card, .gastronomy-card, .testimonial-card, .about-card, .event-item').forEach(el => {
        observer.observe(el);
    });
}

// ==================== ANIMATED COUNTERS ====================
function initializeCounters() {
    const counters = document.querySelectorAll('.about-number');
    
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                animateCounter(entry.target);
                entry.target.dataset.animated = 'true';
            }
        });
    }, observerOptions);

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element) {
    const target = parseInt(element.dataset.target);
    const duration = 2000; // 2 seconds
    const start = Date.now();

    function update() {
        const elapsed = Date.now() - start;
        const progress = Math.min(elapsed / duration, 1);
        const current = Math.floor(progress * target);
        element.textContent = current.toLocaleString('pt-BR');

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    update();
}

// ==================== ITINERARY BUILDER ====================
function openItineraryBuilder() {
    const modal = document.getElementById('itineraryModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeItineraryBuilder() {
    const modal = document.getElementById('itineraryModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    // Reset form
    document.querySelectorAll('input[type="radio"]').forEach(input => input.checked = false);
    document.getElementById('itineraryResults').innerHTML = '';
}

function generateItinerary() {
    const type = document.querySelector('input[name="type"]:checked')?.value;
    const duration = document.querySelector('input[name="duration"]:checked')?.value;

    if (!type || !duration) {
        alert('Por favor, selecione um tipo de passeio e duração');
        return;
    }

    const itineraries = {
        familia: {
            manha: ['Zoobotânico', 'Parque Ecológico', 'Praça Rui Barbosa'],
            tarde: ['Mercadão Municipal', 'Shopping Iguatemi', 'Parque Cidade da Criança'],
            noite: ['Praça Rui Barbosa', 'Passeio na Represa'],
            'dia-inteiro': ['Zoobotânico', 'Almoço no Mercadão', 'Parque Ecológico', 'Praça Rui Barbosa', 'Jantar em Restaurante']
        },
        gastronomia: {
            manha: ['Café em Cafeteria Local', 'Mercadão Municipal'],
            tarde: ['Almoço em Restaurante Tradicional', 'Doces de Schmitt'],
            noite: ['Restaurante Jangada', 'Coco Bambu', 'Bar com Espetinhos'],
            'dia-inteiro': ['Café Especial', 'Almoço Árabe', 'Café da Tarde', 'Jantar Sofisticado', 'Drinks em Bar']
        },
        natureza: {
            manha: ['Parque Ecológico', 'Trilhas'],
            tarde: ['Represa Municipal', 'Piquenique'],
            noite: ['Passeio Noturno na Represa'],
            'dia-inteiro': ['Parque Ecológico', 'Trilhas Matinais', 'Almoço na Natureza', 'Represa Municipal', 'Pôr do Sol']
        },
        cultural: {
            manha: ['Complexo Swift', 'Catedral São José'],
            tarde: ['Teatro Municipal Paulo Moura', 'Praça Rui Barbosa'],
            noite: ['Apresentação no Teatro Municipal'],
            'dia-inteiro': ['Catedral São José', 'Complexo Swift', 'Almoço Cultural', 'Teatro Municipal', 'Evento Cultural']
        },
        noturno: {
            manha: ['Descanso e Preparação'],
            tarde: ['Café da Tarde', 'Preparação'],
            noite: ['Praça Rui Barbosa Iluminada', 'Bares e Casas Noturnas', 'Restaurante Sofisticado', 'Drinks e Música'],
            'dia-inteiro': ['Dia de Descanso', 'Preparação', 'Jantar Especial', 'Shows e Eventos', 'Diversão Noturna']
        }
    };

    const suggestions = itineraries[type][duration] || [];
    displayItinerary(suggestions, type, duration);
}

function displayItinerary(suggestions, type, duration) {
    const resultsDiv = document.getElementById('itineraryResults');
    let html = `
        <h3>✨ Seu Roteiro Personalizado</h3>
        <p style="color: #666; margin-bottom: 1.5rem;">
            <strong>Tipo:</strong> ${capitalizeText(type)} | <strong>Duração:</strong> ${capitalizeText(duration)}
        </p>
    `;

    suggestions.forEach((item, index) => {
        html += `
            <div class="itinerary-item">
                <strong>${index + 1}. ${item}</strong>
            </div>
        `;
    });

    html += `
        <button class="btn btn-primary" style="width: 100%; margin-top: 1.5rem;" onclick="closeItineraryBuilder()">
            Fechar
        </button>
    `;

    resultsDiv.innerHTML = html;
}

function capitalizeText(text) {
    return text.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

function addToItinerary(attraction) {
    alert(`${attraction} foi adicionado ao seu roteiro! 🎉`);
}

// ==================== MAP INTERACTIONS ====================
function showMapInfo(name, description) {
    const mapInfo = document.getElementById('mapInfo');
    mapInfo.innerHTML = `
        <div>
            <h4>${name}</h4>
            <p>${description}</p>
        </div>
    `;
}

// ==================== GALLERY MODAL ====================
function openGalleryModal(element) {
    const modal = document.getElementById('galleryModal');
    const img = element.querySelector('img');
    const modalImg = document.getElementById('galleryImage');
    
    modalImg.src = img.src;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeGalleryModal() {
    const modal = document.getElementById('galleryModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close gallery modal when clicking outside the image
document.addEventListener('click', (e) => {
    const modal = document.getElementById('galleryModal');
    if (e.target === modal) {
        closeGalleryModal();
    }
});

// Close modals with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeItineraryBuilder();
        closeGalleryModal();
    }
});

// ==================== PARALLAX EFFECT ====================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero-background');
    
    parallaxElements.forEach(element => {
        element.style.backgroundPosition = `center ${scrolled * 0.5}px`;
    });
});

// ==================== SMOOTH SCROLL FOR ANCHOR LINKS ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== FORM VALIDATION ====================
function validateForm() {
    const type = document.querySelector('input[name="type"]:checked');
    const duration = document.querySelector('input[name="duration"]:checked');
    
    return type && duration;
}

// ==================== UTILITY FUNCTIONS ====================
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

// ==================== PERFORMANCE OPTIMIZATION ====================
// Lazy load images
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

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ==================== ACCESSIBILITY ====================
// Ensure all interactive elements are keyboard accessible
document.querySelectorAll('button, a, input, select, textarea').forEach(element => {
    element.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && element.tagName !== 'TEXTAREA') {
            element.click();
        }
    });
});

// ==================== ANALYTICS TRACKING ====================
function trackEvent(eventName, eventData = {}) {
    if (window.gtag) {
        gtag('event', eventName, eventData);
    }
    console.log(`Event tracked: ${eventName}`, eventData);
}

// Track button clicks
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => {
        trackEvent('button_click', {
            button_text: button.textContent.trim()
        });
    });
});

// Track section views
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            trackEvent('section_view', {
                section_id: entry.target.id
            });
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('section[id]').forEach(section => {
    sectionObserver.observe(section);
});

// ==================== RESPONSIVE BEHAVIOR ====================
const mediaQuery = window.matchMedia('(max-width: 768px)');

function handleMediaChange(e) {
    if (e.matches) {
        // Mobile behavior
        console.log('Mobile view activated');
    } else {
        // Desktop behavior
        console.log('Desktop view activated');
    }
}

mediaQuery.addEventListener('change', handleMediaChange);

// ==================== ERROR HANDLING ====================
window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
    // Could send error to logging service
});

// ==================== PERFORMANCE MONITORING ====================
if (window.performance && window.performance.timing) {
    window.addEventListener('load', () => {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log('Page load time:', pageLoadTime + 'ms');
    });
}

// ==================== CUSTOM SCROLL BEHAVIOR ====================
let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            updateScrollPosition();
            ticking = false;
        });
        ticking = true;
    }
});

function updateScrollPosition() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight;
    const winHeight = window.innerHeight;
    const scrollPercent = scrollTop / (docHeight - winHeight);
    
    // Update scroll progress indicator if needed
    document.documentElement.style.setProperty('--scroll-percent', scrollPercent);
}

// ==================== PRINT STYLES ====================
window.addEventListener('beforeprint', () => {
    document.body.style.background = 'white';
});

window.addEventListener('afterprint', () => {
    document.body.style.background = '';
});

console.log('✨ Landing page script loaded successfully!');
