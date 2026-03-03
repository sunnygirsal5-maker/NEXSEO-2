// ==========================================================================
// Navbar Scroll Effect
// ==========================================================================
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ==========================================================================
// Scroll Reveal Animations (Intersection Observer)
// ==========================================================================
const fadeElements = document.querySelectorAll('.fade-up');

const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

fadeElements.forEach(el => observer.observe(el));

// Trigger initial check
setTimeout(() => {
    fadeElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 50) {
            el.classList.add('visible');
        }
    });
}, 100);

// ==========================================================================
// Smooth Scrolling for Anchor Links
// ==========================================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            e.preventDefault();
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    });
});

// ==========================================================================
// Counter Animation
// ==========================================================================
const counters = document.querySelectorAll('.stat-number');
const counterObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = +counter.getAttribute('data-target');
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60fps

            let current = 0;
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.innerText = Math.ceil(current) + "+";
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.innerText = target + "+";
                }
            };
            updateCounter();
            obs.unobserve(counter); // Only animate once
        }
    });
}, { threshold: 0.5 });

counters.forEach(counter => counterObserver.observe(counter));

// ==========================================================================
// Skill Progress Animation
// ==========================================================================
const skillBars = document.querySelectorAll('.skill-progress');
const skillObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bar = entry.target;
            const targetWidth = bar.getAttribute('data-width');
            bar.style.width = targetWidth;
            obs.unobserve(bar); // Only animate once
        }
    });
}, { threshold: 0.5 });

skillBars.forEach(bar => skillObserver.observe(bar));

// ==========================================================================
// Read More Expanders
// ==========================================================================
document.querySelectorAll('.read-more-btn').forEach(btn => {
    btn.addEventListener('click', function () {
        const container = this.previousElementSibling; // .expandable-content
        if (!container) return;
        const expandedText = container.querySelector('.expanded-text');
        if (!expandedText) return;

        if (expandedText.style.display === 'none') {
            expandedText.style.display = 'block';
            this.innerHTML = 'Read Less <i class="fa-solid fa-chevron-up"></i>';
        } else {
            expandedText.style.display = 'none';
            this.innerHTML = 'Read More <i class="fa-solid fa-chevron-down"></i>';
        }
    });
});

// ==========================================================================
// Modern Custom Cursor
// ==========================================================================
const isTouchDevice = () => {
    return (('ontouchstart' in window) || (navigator.maxTouchPoints > 0));
};

if (!isTouchDevice()) {
    // Create cursor elements dynamically
    const cursorDot = document.createElement('div');
    cursorDot.classList.add('cursor-dot');
    document.body.appendChild(cursorDot);

    const cursorOutline = document.createElement('div');
    cursorOutline.classList.add('cursor-outline');
    document.body.appendChild(cursorOutline);

    window.addEventListener('mousemove', function (e) {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 150, fill: "forwards" });
    });

    // Hover effect for interactive elements
    const addCursorHoverEffects = () => {
        const interactibles = document.querySelectorAll('a, button, input, textarea, .hover-target');
        interactibles.forEach(el => {
            if (!el.dataset.cursorObserved) {
                el.dataset.cursorObserved = "true";
                el.addEventListener('mouseenter', () => cursorOutline.classList.add('hovering'));
                el.addEventListener('mouseleave', () => cursorOutline.classList.remove('hovering'));
            }
        });
    };

    // Initial run and periodic check for newly added elements
    addCursorHoverEffects();
    setInterval(addCursorHoverEffects, 1000);
}

// ==========================================================================
// Service Tabs Expander Toggle
// ==========================================================================
function toggleServiceTab(element) {
    const details = element.querySelector('.service-details');
    // Close other open tabs
    document.querySelectorAll('.service-details').forEach(el => {
        if (el !== details && el.style.display === 'block') {
            el.style.display = 'none';
        }
    });

    // Toggle current tab
    if (details.style.display === 'none') {
        details.style.display = 'block';
    } else {
        details.style.display = 'none';
    }
}

// ==========================================================================
// Site Audit Toggle functionality
// ==========================================================================
const showAuditBtn = document.getElementById('show-audit-btn');
const auditForm = document.getElementById('audit-form');

if (showAuditBtn && auditForm) {
    showAuditBtn.addEventListener('click', () => {
        showAuditBtn.style.display = 'none';
        auditForm.style.display = 'flex';
        auditForm.querySelector('input').focus();
    });
}
