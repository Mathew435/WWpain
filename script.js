// Function to display current date and time
function displayDateTime() {
    const now = new Date();
    const dateTimeString = now.toLocaleString();
    const datetimeElement = document.getElementById('datetime');
    
    if (datetimeElement) {
        datetimeElement.textContent = `Current Date & Time: ${dateTimeString}`;
    }
}

// Function to update date and time every second
function updateDateTime() {
    displayDateTime();
    setInterval(displayDateTime, 1000);
}

// Mobile navigation menu functionality
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle mobile menu
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Add some interactive effects
function addInteractiveEffects() {
    // Add hover effects to sections
    const sections = document.querySelectorAll('.section');
    
    sections.forEach(section => {
        section.addEventListener('mouseenter', () => {
            section.style.transform = 'scale(1.02)';
            section.style.transition = 'transform 0.3s ease';
        });
        
        section.addEventListener('mouseleave', () => {
            section.style.transform = 'scale(1)';
        });
    });
}

// Initialize everything when the page loads
document.addEventListener('DOMContentLoaded', () => {
    console.log('Website loaded successfully!');
    
    // Initialize all functions
    updateDateTime();
    initMobileMenu();
    initSmoothScrolling();
    addInteractiveEffects();
    
    // Add a welcome message to console
    console.log('Welcome to My Website! 🎉');
    console.log('Features:');
    console.log('- Responsive design');
    console.log('- Smooth scrolling navigation');
    console.log('- Real-time date and time display');
    console.log('- Mobile-friendly navigation menu');
}); 