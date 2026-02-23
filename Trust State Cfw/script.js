// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu li a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        window.scrollTo({
            top: targetElement.offsetTop - 70,
            behavior: 'smooth'
        });
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(18, 18, 18, 0.98)';
        navbar.style.padding = '0.5rem 0';
    } else {
        navbar.style.background = 'rgba(18, 18, 18, 0.9)';
        navbar.style.padding = '1rem 0';
    }
});

// Form submission handling
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;
        
        // In a real application, you would send this data to a server
        // For now, we'll just show an alert
        alert(`Thank you ${name}! Your message has been sent. We will contact you at ${email}.`);
        
        // Reset form
        this.reset();
    });
}

// Intersection Observer for animations
document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);

    // Observe elements that should animate when scrolled into view
    document.querySelectorAll('.feature-card, .stat, .about-text, .community-text').forEach(el => {
        observer.observe(el);
    });
});

// Language Switching Functionality
const languageSelect = document.getElementById('language-select');

// Function to translate content based on selected language
function translateContent(lang) {
    // Update text content based on data attributes
    const elements = document.querySelectorAll('[data-text-en], [data-text-ar], [data-text-it]');
    elements.forEach(element => {
        const text = element.getAttribute(`data-text-${lang}`);
        if (text) {
            element.textContent = text;
        }
    });
    
    // Update input placeholders
    const inputs = document.querySelectorAll('input[placeholder], textarea[placeholder]');
    inputs.forEach(input => {
        const placeholder = input.getAttribute(`data-placeholder-${lang}`);
        if (placeholder) {
            input.placeholder = placeholder;
        }
    });
    
    // Update title based on language
    const titles = document.querySelectorAll('title[data-lang]');
    titles.forEach(title => {
        if (title.getAttribute('data-lang') === lang) {
            document.title = title.textContent;
        }
    });
    
    // Set RTL direction for Arabic
    if (lang === 'ar') {
        document.documentElement.setAttribute('dir', 'rtl');
        document.body.style.direction = 'rtl';
    } else {
        document.documentElement.setAttribute('dir', 'ltr');
        document.body.style.direction = 'ltr';
    }
    
    // Store selected language in localStorage
    localStorage.setItem('selectedLanguage', lang);
}

// Event listener for language selector
if (languageSelect) {
    languageSelect.addEventListener('change', function() {
        const selectedLang = this.value;
        translateContent(selectedLang);
    });
}

// Check for saved language preference or default to 'en'
const savedLanguage = localStorage.getItem('selectedLanguage') || 'en';
languageSelect.value = savedLanguage;
translateContent(savedLanguage);

// Add animation classes to CSS
const style = document.createElement('style');
style.innerHTML = `
    .feature-card, .stat, .about-text, .community-text {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .feature-card.animate, .stat.animate, .about-text.animate, .community-text.animate {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);