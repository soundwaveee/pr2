// Authentication management for BookVault
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    
    // Update profile name if logged in
    const profileNameElement = document.getElementById('profileName');
    if (profileNameElement) {
        if (isLoggedIn) {
            const userProfile = JSON.parse(localStorage.getItem('userProfile')) || {};
            profileNameElement.textContent = userProfile.username || 'User';
        } else {
            profileNameElement.textContent = 'Guest';
        }
    }
    
    // Redirect to login if trying to access protected pages
    const protectedPages = ['profile.html', 'bucket.html'];
    const currentPage = window.location.pathname.split('/').pop();
    
    if (protectedPages.includes(currentPage) && !isLoggedIn) {
        alert('Please login to access this page');
        window.location.href = 'login.html';
    }
});