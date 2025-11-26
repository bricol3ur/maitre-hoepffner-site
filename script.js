document.addEventListener('DOMContentLoaded', function() {

    // Form submission handling
    const contactForm = document.querySelector('form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Here you would typically send the form data to a server
            // For demo purposes, we'll just show an alert
            alert('Merci pour votre message. Nous vous contacterons rapidement.');
            contactForm.reset();
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            if (this.getAttribute('href') !== '#') {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    window.scrollTo({
                        top: target.offsetTop - 100,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Sticky navbar functionality
    const navbar = document.querySelector('custom-navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('shadow-md', 'bg-white', 'bg-opacity-90');
                navbar.classList.remove('bg-transparent');
            } else {
                navbar.classList.remove('shadow-md', 'bg-white', 'bg-opacity-90');
                // navbar.classList.add('bg-transparent');
            }
        });
    }

    // Feather icons replacement
    if (typeof feather !== 'undefined') {
        feather.replace();
    }

    // Initialize any other plugins or custom functionality here
});