// Mobile Navigation
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling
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

// Form validation and submission
const form = document.getElementById('registrationForm');

form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Simple validation
    if (!data.name || !data.rollNo || !data.class || !data.mobile || !data.dob || !data.terms) {
        alert('कृपया सर्व आवश्यक माहिती भरा!');
        return;
    }
    
    // Age validation
    const dob = new Date(data.dob);
    const age = new Date().getFullYear() - dob.getFullYear();
    if (age < 15 || age > 30) {
        alert('वय १५ ते ३० वर्षांच्या मर्यादेत असावे!');
        return;
    }
    
    // Mobile validation
    const mobileRegex = /^[6-9]\