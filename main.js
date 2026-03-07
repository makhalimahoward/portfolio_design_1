const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const body = document.body;

// Check for saved user preference
if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
    themeIcon.classList.replace('ri-moon-line', 'ri-sun-line');
}

themeToggle.addEventListener('click', () => {
    // 1. Toggle the class on the body
    body.classList.toggle('dark-mode');
    
    // 2. Check if dark mode is now active
    const isDark = body.classList.contains('dark-mode');
    
    // 3. Swap the icon
    if (isDark) {
        themeIcon.classList.replace('ri-moon-line', 'ri-sun-line');
        localStorage.setItem('theme', 'dark'); // Save preference
    } else {
        themeIcon.classList.replace('ri-sun-line', 'ri-moon-line');
        localStorage.setItem('theme', 'light'); // Save preference
    }
});

const menuIcon = document.querySelector('#menu-icon');
const navLinks = document.querySelector('.nav-links');

// Toggle Menu
menuIcon.onclick = () => {
    // 1. Toggle the 'open' class on the menu
    navLinks.classList.toggle('open');
    
    // 2. Change icon from 'menu' to 'close'
    // This assumes you are using remixicon (ri-menu-line and ri-close-line)
    if (navLinks.classList.contains('open')) {
        menuIcon.classList.replace('ri-menu-line', 'ri-close-line');
    } else {
        menuIcon.classList.replace('ri-close-line', 'ri-menu-line');
    }
};

// Close menu when clicking a link (optional but recommended)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.onclick = () => {
        navLinks.classList.remove('open');
        menuIcon.classList.replace('ri-close-line', 'ri-menu-line');
    }
});