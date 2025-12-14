// navigation.js

function navigateTo(page) {
    // Map pages URLs
    const pages = {
        'home': 'HomePage.html',
        'projects': 'My_Project_Page.html',
        'contact': 'Contact_Page.html'
    };
    
    // Go to the page
    window.location.href = pages[page] || 'HomePage.html';
}