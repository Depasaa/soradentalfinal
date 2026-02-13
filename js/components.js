// Function to load HTML components
function loadComponent(id, file, callback) {
    fetch(file)
        .then(response => {
            if (!response.ok) throw new Error(`Failed to load ${file}`);
            return response.text();
        })
        .then(data => {
            document.getElementById(id).innerHTML = data;
            if (callback) callback();
        })
        .catch(error => console.error(error));
}

// Helper to set active nav link
function setActiveLink() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (linkPath === currentPath) {
            link.classList.add('active');
        }
    });
}
// Helper to re-initialize bootstrap components if needed (mainly for toggler)
// Note: Bootstrap 5 uses data-attributes, so often it works automatically if the DOM is present.
// However, since we inject HTML dynamically, we might need to ensure the event listeners work.
// Bootstrap 5's data-bs-toggle usually delegates, but let's see.

document.addEventListener("DOMContentLoaded", function () {
    // Load Header
    loadComponent('header-placeholder', 'components/header.html', () => {
        setActiveLink();
        // Since we are injecting the navbar, we need to ensure the hamburger styling/behavior works consistently
        // If there are specific JS initializations for the menu in main.js (if it existed), we'd call them here.
        
        // Mobile Menu fix for injected content if needed
        const toggler = document.querySelector('.navbar-toggler');
        const collapse = document.querySelector('.navbar-collapse');
        
        // This is just to ensure the classes match what Bootstrap expects if anything was custom
    });

    // Load Footer
    loadComponent('footer-placeholder', 'components/footer.html');
});
