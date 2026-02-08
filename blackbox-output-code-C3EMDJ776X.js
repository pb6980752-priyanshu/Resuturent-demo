// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Mobile nav toggle (if needed, but kept simple)
const navToggle = document.querySelector('.logo'); // Placeholder, can add a hamburger if desired
// For now, nav is always visible; expand if adding mobile menu.