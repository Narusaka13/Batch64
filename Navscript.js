// navigation.js
document.addEventListener('DOMContentLoaded', function() {
    // Navigation links
    const homeLink = document.getElementById('home-link');
    const projectsLink = document.getElementById('projects-link');
    const contactLink = document.getElementById('contact-link');
    
    // Navigation function
    function navigateTo(page) {
        // Remove active class from all links
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.classList.remove('active');
        });
        
        // Add active class to clicked link
        if (page === 'home') {
            homeLink.classList.add('active');
            window.location.href = 'HomePage.html';
        } else if (page === 'projects') {
            projectsLink.classList.add('active');
            window.location.href = 'My_Project_Page.html';
        } else if (page === 'contact') {
            contactLink.classList.add('active');
            window.location.href = 'Contact_Page.html';
        }
    }
    
    // Event listeners
    if (homeLink) {
        homeLink.addEventListener('click', function(e) {
            e.preventDefault();
            navigateTo('home');
        });
    }
    
    if (projectsLink) {
        projectsLink.addEventListener('click', function(e) {
            e.preventDefault();
            navigateTo('projects');
        });
    }
    
    if (contactLink) {
        contactLink.addEventListener('click', function(e) {
            e.preventDefault();
            navigateTo('contact');
        });
    }
    
    // Set active link based on current page
    const currentPage = window.location.pathname.split('/').pop();
    if (currentPage === 'HomePage.html' || currentPage === 'index.html') {
        homeLink.classList.add('active');
    } else if (currentPage === 'My_Project_Page.html') {
        projectsLink.classList.add('active');
    } else if (currentPage === 'Contact_Page.html') {
        contactLink.classList.add('active');
    }
});