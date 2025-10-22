// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavigation();
    initTabs();
    initMythCards();
    initFAQ();
    initScrollAnimations();
    initFAQSearch();
});

// Navigation functionality
function initNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Mobile menu toggle
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });
    
    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.backgroundColor = '#FFFFFF';
            navbar.style.backdropFilter = 'none';
        }
    });
}

// Tab functionality for vaccination calendar
function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.dataset.tab;
            
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            this.classList.add('active');
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
}

// Myth cards flip functionality
function initMythCards() {
    const mythCards = document.querySelectorAll('.myth-card');
    
    mythCards.forEach(card => {
        card.addEventListener('click', function() {
            this.classList.toggle('flipped');
        });
        
        // Add hover effect for desktop
        card.addEventListener('mouseenter', function() {
            if (window.innerWidth > 768) {
                this.classList.add('flipped');
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (window.innerWidth > 768) {
                this.classList.remove('flipped');
            }
        });
    });
}

// FAQ accordion functionality
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Close all FAQ items
            faqItems.forEach(faqItem => {
                faqItem.classList.remove('active');
            });
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// FAQ search functionality
function initFAQSearch() {
    const searchInput = document.getElementById('faqSearch');
    const faqItems = document.querySelectorAll('.faq-item');
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase().trim();
        
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question h3').textContent.toLowerCase();
            const answer = item.querySelector('.faq-answer p').textContent.toLowerCase();
            
            if (question.includes(searchTerm) || answer.includes(searchTerm)) {
                item.style.display = 'block';
                item.classList.remove('hidden');
            } else {
                item.style.display = 'none';
                item.classList.add('hidden');
            }
        });
        
        // If search is empty, show all items
        if (searchTerm === '') {
            faqItems.forEach(item => {
                item.style.display = 'block';
                item.classList.remove('hidden');
            });
        }
    });
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.stat-card, .timeline-item, .myth-card, .faq-item, .pni-card');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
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

// Enhanced scroll behavior for navigation
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const navHeight = document.querySelector('.navbar').offsetHeight;
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - navHeight - 100;
        const sectionHeight = section.offsetHeight;
        if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Add scroll listener for active nav link
window.addEventListener('scroll', debounce(updateActiveNavLink, 10));

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// Add click analytics (simple logging)
function logInteraction(element, action) {
    console.log(`User ${action} on ${element}`);
    // In a real application, you would send this data to an analytics service
}

// Add interaction logging to key elements
document.addEventListener('click', function(e) {
    if (e.target.matches('.btn')) {
        logInteraction('button', 'clicked');
    }
    if (e.target.matches('.myth-card')) {
        logInteraction('myth-card', 'flipped');
    }
    if (e.target.matches('.faq-question')) {
        logInteraction('faq-item', 'expanded');
    }
});

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    // Escape key to close mobile menu
    if (e.key === 'Escape') {
        document.getElementById('navMenu').classList.remove('active');
    }
    
    // Enter key to activate focused elements
    if (e.key === 'Enter') {
        if (e.target.matches('.myth-card')) {
            e.target.classList.toggle('flipped');
        }
        if (e.target.matches('.faq-question')) {
            e.target.click();
        }
    }
});

// Add print functionality
function printCalendar() {
    const printWindow = window.open('', '_blank');
    const calendarContent = document.querySelector('#calendario').innerHTML;
    
    printWindow.document.write(`
        <html>
        <head>
            <title>Calendário de Vacinação - Brasil</title>
            <style>
                body { font-family: Arial, sans-serif; }
                .timeline-item { margin-bottom: 20px; padding: 15px; border: 1px solid #ddd; }
                .timeline-marker { display: inline-block; width: 50px; height: 20px; background: #1976D2; color: white; text-align: center; margin-right: 15px; }
                ul { margin: 10px 0; }
                li { margin: 5px 0; }
            </style>
        </head>
        <body>
            <h1>Calendário de Vacinação - Brasil</h1>
            ${calendarContent}
        </body>
        </html>
    `);
    
    printWindow.document.close();
    printWindow.print();
}

// Add accessibility improvements
function improveAccessibility() {
    // Add ARIA labels to interactive elements
    document.querySelectorAll('.myth-card').forEach((card, index) => {
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `Clique para revelar informação sobre mito ou verdade ${index + 1}`);
        card.setAttribute('tabindex', '0');
    });
    
    document.querySelectorAll('.faq-question').forEach((question, index) => {
        question.setAttribute('role', 'button');
        question.setAttribute('aria-expanded', 'false');
        question.setAttribute('aria-label', `Pergunta ${index + 1}: ${question.textContent}`);
    });
    
    // Update ARIA states when FAQ items are opened
    document.querySelectorAll('.faq-item').forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            question.setAttribute('aria-expanded', !isActive);
        });
    });
}

// Initialize accessibility improvements
improveAccessibility();

// Add performance monitoring
function monitorPerformance() {
    window.addEventListener('load', function() {
        const loadTime = performance.now();
        console.log(`Page loaded in ${loadTime.toFixed(2)}ms`);
    });
}

// Initialize performance monitoring
monitorPerformance();