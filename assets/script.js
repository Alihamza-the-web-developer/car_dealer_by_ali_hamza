// Elite Motors - JavaScript functionality

document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize all functionality
    initNavigation();
    initScrollAnimations();
    initContactForm();
    initParallaxEffects();
    initVehicleAnimations();
    initStatCounters();
    
    // Cookie consent functionality
    initCookieConsent();
});

// Navigation functionality
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
            navbar.style.background = 'rgba(10, 10, 10, 0.98)';
            navbar.style.backdropFilter = 'blur(15px)';
        } else {
            navbar.classList.remove('scrolled');
            navbar.style.background = 'rgba(10, 10, 10, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        }
    });
    
    // Smooth scroll for anchor links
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
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                bootstrap.Collapse.getInstance(navbarCollapse).hide();
            }
        });
    });
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll(
        '.vehicle-card, .feature-item, .value-card, .tech-feature-card, ' +
        '.milestone-card, .achievement-card, .vision-card, .showcase-card, ' +
        '.timeline-item, .specs-card'
    );
    
    animatedElements.forEach((el, index) => {
        el.classList.add('fade-in');
        el.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(el);
    });
}

// Contact form functionality
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Validate form
            if (validateContactForm(data)) {
                // Show loading state
                showFormLoading(true);
                
                // Simulate form submission
                setTimeout(() => {
                    showFormLoading(false);
                    showFormSuccess();
                    contactForm.reset();
                }, 2000);
            }
        });
        
        // Real-time validation
        const inputs = contactForm.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
        });
    }
}

// Form validation
function validateContactForm(data) {
    let isValid = true;
    const errors = [];
    
    // Required fields
    const requiredFields = ['firstName', 'lastName', 'email', 'subject', 'message'];
    requiredFields.forEach(field => {
        if (!data[field] || data[field].trim() === '') {
            errors.push(`${field} is required`);
            isValid = false;
        }
    });
    
    // Email validation
    if (data.email && !isValidEmail(data.email)) {
        errors.push('Please enter a valid email address');
        isValid = false;
    }
    
    // Privacy policy agreement
    if (!data.privacy) {
        errors.push('You must agree to the privacy policy');
        isValid = false;
    }
    
    if (!isValid) {
        showFormErrors(errors);
    }
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    let isValid = true;
    let message = '';
    
    // Remove existing validation styling
    field.classList.remove('is-valid', 'is-invalid');
    
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        message = 'This field is required';
    } else if (fieldName === 'email' && value && !isValidEmail(value)) {
        isValid = false;
        message = 'Please enter a valid email address';
    }
    
    // Apply validation styling
    if (value) {
        field.classList.add(isValid ? 'is-valid' : 'is-invalid');
        
        // Show/hide feedback
        let feedback = field.parentNode.querySelector('.invalid-feedback');
        if (!isValid) {
            if (!feedback) {
                feedback = document.createElement('div');
                feedback.className = 'invalid-feedback';
                field.parentNode.appendChild(feedback);
            }
            feedback.textContent = message;
        } else if (feedback) {
            feedback.remove();
        }
    }
    
    return isValid;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showFormLoading(loading) {
    const submitBtn = document.querySelector('#contactForm button[type="submit"]');
    if (loading) {
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';
        submitBtn.disabled = true;
    } else {
        submitBtn.innerHTML = 'Send Message';
        submitBtn.disabled = false;
    }
}

function showFormSuccess() {
    // Create success message
    const successDiv = document.createElement('div');
    successDiv.className = 'alert alert-success alert-dismissible fade show mt-3';
    successDiv.innerHTML = `
        <i class="fas fa-check-circle me-2"></i>
        Thank you for your message! We'll get back to you within 24 hours.
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    const form = document.getElementById('contactForm');
    form.insertAdjacentElement('afterend', successDiv);
    
    // Remove success message after 5 seconds
    setTimeout(() => {
        if (successDiv.parentNode) {
            successDiv.remove();
        }
    }, 5000);
}

function showFormErrors(errors) {
    // Create error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'alert alert-danger alert-dismissible fade show mt-3';
    errorDiv.innerHTML = `
        <i class="fas fa-exclamation-triangle me-2"></i>
        Please correct the following errors:
        <ul class="mb-0 mt-2">
            ${errors.map(error => `<li>${error}</li>`).join('')}
        </ul>
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    const form = document.getElementById('contactForm');
    const existingError = form.nextElementSibling;
    if (existingError && existingError.classList.contains('alert-danger')) {
        existingError.remove();
    }
    form.insertAdjacentElement('afterend', errorDiv);
}

// Parallax effects
function initParallaxEffects() {
    const heroImages = document.querySelectorAll('.hero-image');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        heroImages.forEach(img => {
            if (img.closest('.hero-section')) {
                img.style.transform = `translateY(${rate}px)`;
            }
        });
    });
}

// Vehicle card animations
function initVehicleAnimations() {
    const vehicleCards = document.querySelectorAll('.vehicle-card');
    
    vehicleCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Gallery image lightbox effect
    const galleryImages = document.querySelectorAll('.gallery-image');
    galleryImages.forEach(img => {
        img.addEventListener('click', function() {
            openImageModal(this.src, this.alt);
        });
    });
}

// Animated counters for statistics
function initStatCounters() {
    const statNumbers = document.querySelectorAll('.stat-number, .milestone-number');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => {
        counterObserver.observe(stat);
    });
}

function animateCounter(element) {
    const text = element.textContent;
    const number = parseInt(text.replace(/[^0-9]/g, ''));
    const suffix = text.replace(/[0-9]/g, '');
    const duration = 2000;
    const increment = number / (duration / 16);
    
    let current = 0;
    const timer = setInterval(() => {
        current += increment;
        if (current >= number) {
            current = number;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current) + suffix;
    }, 16);
}

// Image modal functionality
function openImageModal(src, alt) {
    // Create modal if it doesn't exist
    let modal = document.getElementById('imageModal');
    if (!modal) {
        modal = createImageModal();
    }
    
    const modalImg = modal.querySelector('.modal-image');
    const modalCaption = modal.querySelector('.modal-caption');
    
    modalImg.src = src;
    modalCaption.textContent = alt;
    
    const bootstrapModal = new bootstrap.Modal(modal);
    bootstrapModal.show();
}

function createImageModal() {
    const modal = document.createElement('div');
    modal.id = 'imageModal';
    modal.className = 'modal fade';
    modal.innerHTML = `
        <div class="modal-dialog modal-lg modal-dialog-centered">
            <div class="modal-content bg-dark">
                <div class="modal-header border-secondary">
                    <h5 class="modal-title text-white">Image Gallery</h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body text-center">
                    <img src="" alt="" class="modal-image img-fluid rounded">
                    <p class="modal-caption text-light mt-3"></p>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    return modal;
}

// Cookie consent functionality
function initCookieConsent() {
    // Check if consent already given
    if (!localStorage.getItem('cookieConsent')) {
        showCookieConsent();
    }
}

function showCookieConsent() {
    const consentBanner = document.createElement('div');
    consentBanner.id = 'cookieConsent';
    consentBanner.className = 'cookie-consent';
    consentBanner.innerHTML = `
        <div class="cookie-consent-content">
            <div class="cookie-text">
                <i class="fas fa-cookie-bite me-2"></i>
                We use cookies on this website to enhance the experience. 
                <a href="privacy.html" target="_blank">Learn more</a>
            </div>
            <div class="cookie-actions">
                <button class="btn btn-outline-light btn-sm me-2" onclick="acceptCookies()">Accept</button>
                <button class="btn btn-link btn-sm text-light" onclick="declineCookies()">Decline</button>
            </div>
        </div>
    `;
    
    // Add CSS for cookie banner
    const style = document.createElement('style');
    style.textContent = `
        .cookie-consent {
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            background: rgba(10, 10, 10, 0.95);
            backdrop-filter: blur(10px);
            border-top: 1px solid #333;
            padding: 20px;
            z-index: 9999;
            transform: translateY(100%);
            transition: transform 0.3s ease;
        }
        .cookie-consent.show {
            transform: translateY(0);
        }
        .cookie-consent-content {
            display: flex;
            justify-content: space-between;
            align-items: center;
            max-width: 1200px;
            margin: 0 auto;
        }
        .cookie-text {
            color: #fff;
            flex: 1;
            margin-right: 20px;
        }
        .cookie-text a {
            color: #00aaff;
            text-decoration: none;
        }
        .cookie-text a:hover {
            text-decoration: underline;
        }
        .cookie-actions {
            display: flex;
            align-items: center;
        }
        @media (max-width: 768px) {
            .cookie-consent-content {
                flex-direction: column;
                text-align: center;
            }
            .cookie-text {
                margin-right: 0;
                margin-bottom: 15px;
            }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(consentBanner);
    
    // Show banner with animation
    setTimeout(() => {
        consentBanner.classList.add('show');
    }, 1000);
}

function acceptCookies() {
    localStorage.setItem('cookieConsent', 'accepted');
    hideCookieConsent();
}

function declineCookies() {
    localStorage.setItem('cookieConsent', 'declined');
    hideCookieConsent();
}

function hideCookieConsent() {
    const banner = document.getElementById('cookieConsent');
    if (banner) {
        banner.classList.remove('show');
        setTimeout(() => {
            banner.remove();
        }, 300);
    }
}

// Utility functions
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

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Add smooth scroll behavior for better UX
window.addEventListener('scroll', throttle(function() {
    // Add any scroll-based animations or effects here
}, 16));

// Preload critical images
function preloadImages() {
    const criticalImages = [
        'https://pixabay.com/get/gf55d3a7f2dd79f87385dbadfc013d25bd7c5c9221381bbbf84e0bbbf8ddf85ac940579d572a48e6d31dfbaf6bf9d1c8bfe84b0a45879fe6cf97a5444ac3e953d_1280.jpg',
        'https://pixabay.com/get/g7fb9c0d38154f30f7208f5697ff34ffb4bf8b6eea54c13779c58f707fb81003869966c017e56fd5bc482302d34ce78052199b1f0950522d54bdca27c3d6ce938_1280.jpg',
        'https://pixabay.com/get/g711c07ad6f11156df7518651894374a819292e76622e2a85a71d7534fe16e73f89fcd5515b1d121826dd4428ebc180fec9786968e07c6ff0a14948f905000f18_1280.jpg',
        'https://pixabay.com/get/g0afa313e007d6abb72d62a9a878a54be9c249e8cbe36ddd8d2b4f22162b4e0231cb426768e6e40131c319d560ad836ca49e506b4d60d5549a7089b8fc0bc4552_1280.jpg'
    ];
    
    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// Initialize preloading
preloadImages();

// Performance optimization
if ('requestIdleCallback' in window) {
    requestIdleCallback(() => {
        // Initialize non-critical features during idle time
        initAdvancedAnimations();
    });
} else {
    // Fallback for browsers without requestIdleCallback
    setTimeout(initAdvancedAnimations, 1000);
}

function initAdvancedAnimations() {
    // Add advanced animations and effects here
    const elements = document.querySelectorAll('.tech-feature-card, .value-card');
    elements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.1}s`;
    });
}

// Global error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
    // You could send this to an error reporting service
});

// Make functions globally available
window.acceptCookies = acceptCookies;
window.declineCookies = declineCookies;
