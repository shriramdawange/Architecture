/* ==========================================
   RUSHAB CHATRE - ARCHITECTURE & DESIGN
   Advanced Interactive JavaScript
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ========== INITIALIZATION ==========
    initLoader();
    initCursor();
    initNavbar();
    initMobileMenu();
    initScrollAnimations();
    initSmoothScroll();
    initFormHandling();
    initInteractiveCursor();
    initParallaxEffects();
    initCounterAnimation();
    initMagneticButtons();
    initProjectCards();
    initServiceCards();
    initTestimonialAnimation();

    console.log('%c Rushab Chatre - Architecture & Design ', 'background: linear-gradient(135deg, #d4af37, #6366f1); color: white; font-size: 16px; font-weight: bold; padding: 10px 20px; border-radius: 5px;');
    console.log('%c Visionary Architecture Studio ', 'color: #d4af37; font-size: 12px; font-style: italic;');
});

// ========== LOADER ANIMATION ==========
function initLoader() {
    const loader = document.querySelector('.loader');
    
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 2500);
}

// ========== CUSTOM CURSOR ==========
function initCursor() {
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    let mouseX = 0, mouseY = 0;
    let outlineX = 0, outlineY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        cursorDot.style.left = mouseX + 'px';
        cursorDot.style.top = mouseY + 'px';

        // Update outline with slight delay for smooth trail effect
        requestAnimationFrame(() => {
            outlineX += (mouseX - outlineX) * 0.2;
            outlineY += (mouseY - outlineY) * 0.2;

            cursorOutline.style.left = outlineX + 'px';
            cursorOutline.style.top = outlineY + 'px';
        });
    });
}

// ========== INTERACTIVE CURSOR ==========
function initInteractiveCursor() {
    const cursorOutline = document.querySelector('.cursor-outline');
    const interactiveElements = document.querySelectorAll(
        'a, button, .project-card, .service-card, .testimonial-card, input, textarea, select'
    );

    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorOutline.classList.add('hover');
        });
        
        el.addEventListener('mouseleave', () => {
            cursorOutline.classList.remove('hover');
        });
    });
}

// ========== NAVBAR ==========
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });

    // Navbar link active state
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
}

// ========== MOBILE MENU ==========
function initMobileMenu() {
    const menuBtn = document.querySelector('.nav-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuBtn.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Close menu on outside click
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.navbar') && mobileMenu.classList.contains('active')) {
            menuBtn.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// ========== SMOOTH SCROLL ==========
function initSmoothScroll() {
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

// ========== SCROLL REVEAL ANIMATIONS ==========
function initScrollAnimations() {
    const revealElements = document.querySelectorAll('[data-reveal]');

    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.classList.add('revealed');
                }, delay * 100);
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => revealObserver.observe(el));

    // Hero title word reveal animation
    setTimeout(() => {
        const heroWords = document.querySelectorAll('.hero-title .word');
        heroWords.forEach((word, index) => {
            setTimeout(() => {
                word.style.transition = 'opacity 0.8s ease, transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                word.style.opacity = '1';
                word.style.transform = 'translateY(0) rotateX(0)';
            }, 500 + (index * 150));
        });
    }, 500);

    // Hero badge animation
    setTimeout(() => {
        const badge = document.querySelector('.hero-badge');
        if (badge) {
            badge.style.opacity = '1';
            badge.style.transform = 'translateY(0)';
        }
    }, 300);
}

// ========== COUNTER ANIMATION ==========
function initCounterAnimation() {
    const counters = document.querySelectorAll('[data-count]');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.dataset.count);
                const duration = 2000;
                const startTime = performance.now();

                const updateCounter = (currentTime) => {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    const easeOut = 1 - Math.pow(1 - progress, 3);
                    const current = Math.floor(target * easeOut);

                    entry.target.textContent = current;

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    }
                };

                requestAnimationFrame(updateCounter);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));
}

// ========== FORM HANDLING ==========
function initFormHandling() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const submitBtn = contactForm.querySelector('.btn-submit');
        const originalHTML = submitBtn.innerHTML;
        const formData = new FormData(contactForm);

        // Show loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Sending your message...</span>';

        // Simulate form submission
        setTimeout(() => {
            submitBtn.innerHTML = '<span>✓ Message Sent Successfully!</span>';
            submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';

            // Reset after 2 seconds
            setTimeout(() => {
                submitBtn.innerHTML = originalHTML;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
                contactForm.reset();
            }, 2000);
        }, 1500);
    });
}

// ========== MAGNETIC BUTTON EFFECT ==========
function initMagneticButtons() {
    const magneticButtons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-submit');

    magneticButtons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0, 0)';
        });
    });
}

// ========== PROJECT CARDS ==========
function initProjectCards() {
    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            card.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-10px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateY(0) rotateX(0) translateY(0)';
        });
    });
}

// ========== SERVICE CARDS ==========
function initServiceCards() {
    const serviceCards = document.querySelectorAll('.service-card');

    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.boxShadow = '0 25px 50px rgba(99, 102, 241, 0.2)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.boxShadow = '';
        });
    });
}

// ========== TESTIMONIAL CAROUSEL ==========
function initTestimonialAnimation() {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    
    if (testimonialCards.length < 2) return;

    let autoScroll = true;

    // Add scroll animation to cards
    testimonialCards.forEach((card, index) => {
        card.style.animation = `slideIn 0.8s ease ${index * 0.2}s forwards`;
    });
}

// ========== PARALLAX EFFECTS ==========
function initParallaxEffects() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');

    if (parallaxElements.length === 0) return;

    window.addEventListener('scroll', () => {
        parallaxElements.forEach(element => {
            const scrollY = window.pageYOffset;
            const elementOffset = element.offsetTop;
            const distance = scrollY - elementOffset;
            const speed = element.dataset.parallax || 0.5;

            element.style.transform = `translateY(${distance * speed}px)`;
        });
    });

    // Hero image parallax
    const heroImage = document.querySelector('.hero-visual');
    if (heroImage) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            heroImage.style.transform = `translateY(calc(-50% + ${scrolled * 0.15}px))`;
        });
    }
}

// ========== TEXT ANIMATION ON HOVER ==========
class TextScramble {
    constructor(el) {
        this.el = el;
        this.chars = '!<>-_\\/[]{}—=+*^?#________';
        this.update = this.update.bind(this);
    }

    setText(newText) {
        const oldText = this.el.innerText;
        const length = Math.max(oldText.length, newText.length);
        const promise = new Promise((resolve) => this.resolve = resolve);
        this.queue = [];

        for (let i = 0; i < length; i++) {
            const from = oldText[i] || '';
            const to = newText[i] || '';
            const start = Math.floor(Math.random() * 20);
            const end = start + Math.floor(Math.random() * 20);
            this.queue.push({ from, to, start, end });
        }

        cancelAnimationFrame(this.frameRequest);
        this.frame = 0;
        this.update();
        return promise;
    }

    update() {
        let output = '';
        let complete = 0;

        for (let i = 0, n = this.queue.length; i < n; i++) {
            let { from, to, start, end, char } = this.queue[i];

            if (this.frame >= end) {
                complete++;
                output += to;
            } else if (this.frame >= start) {
                if (!char || Math.random() < 0.28) {
                    char = this.randomChar();
                    this.queue[i].char = char;
                }
                output += `<span style="color: var(--color-accent)">${char}</span>`;
            } else {
                output += from;
            }
        }

        this.el.innerHTML = output;

        if (complete === this.queue.length) {
            this.resolve();
        } else {
            this.frameRequest = requestAnimationFrame(this.update);
            this.frame++;
        }
    }

    randomChar() {
        return this.chars[Math.floor(Math.random() * this.chars.length)];
    }
}

// Apply text scramble to nav links
document.querySelectorAll('.nav-link').forEach(link => {
    const originalText = link.textContent;
    const fx = new TextScramble(link);

    link.addEventListener('mouseenter', () => {
        fx.setText(originalText);
    });
});

// ========== LAZY LOADING IMAGES ==========
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src || img.src;
            img.classList.add('loaded');
            observer.unobserve(img);
        }
    });
});

document.querySelectorAll('img').forEach(img => imageObserver.observe(img));

// ========== KEYBOARD NAVIGATION ==========
document.addEventListener('keydown', (e) => {
    // Close mobile menu with Escape key
    if (e.key === 'Escape') {
        const mobileMenu = document.querySelector('.mobile-menu');
        const menuBtn = document.querySelector('.nav-menu-btn');
        
        if (mobileMenu.classList.contains('active')) {
            menuBtn.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
});

// ========== PERFORMANCE OPTIMIZATION ==========
// Debounce scroll events
let scrollTimeout;
window.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
        // Perform scroll-related calculations
    }, 100);
}, { passive: true });

// Preload critical images
function preloadImages() {
    const images = document.querySelectorAll('img[src]');
    images.forEach(img => {
        const preloadImg = new Image();
        preloadImg.src = img.src;
    });
}

// Run preload after page load
window.addEventListener('load', preloadImages);

// ========== PAGE VISIBILITY OPTIMIZATION ==========
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause animations and heavy operations
    } else {
        // Resume animations
    }
});

// ========== UTILITY FUNCTIONS ==========

// Smooth scroll to element
function smoothScrollTo(element, offset = 0) {
    const targetPosition = element.offsetTop - offset;
    window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
    });
}

// Add class with delay
function addClassWithDelay(element, className, delay = 0) {
    setTimeout(() => {
        element.classList.add(className);
    }, delay);
}

// Remove class with delay
function removeClassWithDelay(element, className, delay = 0) {
    setTimeout(() => {
        element.classList.remove(className);
    }, delay);
}

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Get element position relative to viewport
function getElementPosition(element) {
    const rect = element.getBoundingClientRect();
    return {
        top: rect.top,
        left: rect.left,
        bottom: rect.bottom,
        right: rect.right,
        center: {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2
        }
    };
}

// Animate value counter
function animateValue(element, start, end, duration = 1000) {
    const startTime = performance.now();

    const updateValue = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(start + (end - start) * easeOut);

        element.textContent = current;

        if (progress < 1) {
            requestAnimationFrame(updateValue);
        }
    };

    requestAnimationFrame(updateValue);
}

// Create ripple effect
function createRipple(event, element) {
    const circle = document.createElement('span');
    const diameter = Math.max(element.clientWidth, element.clientHeight);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = diameter + 'px';
    circle.style.left = (event.clientX - element.getBoundingClientRect().left - radius) + 'px';
    circle.style.top = (event.clientY - element.getBoundingClientRect().top - radius) + 'px';
    circle.classList.add('ripple');

    element.appendChild(circle);

    setTimeout(() => circle.remove(), 600);
}

// ========== ACCESSIBILITY ENHANCEMENTS ==========

// Add focus management for keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-navigation');
});

// ========== DEVELOPMENT HELPERS ==========
// Enable/disable animations for debugging
window.animationsEnabled = true;

// Log performance metrics
if (window.performance && window.performance.timing) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const timing = window.performance.timing;
            const loadTime = timing.loadEventEnd - timing.navigationStart;
            console.log(`%c Page Load Time: ${loadTime}ms`, 'color: #d4af37; font-weight: bold;');
        }, 0);
    });
}
