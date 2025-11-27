/**
 * Login Page Script
 */

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const btn = loginForm.querySelector('button[type="submit"]');

        // Basic Validation
        if (!email || !password) {
            alert('Please fill in all fields');
            return;
        }

        // Simulate Loading
        const originalText = btn.innerText;
        btn.innerText = 'Signing In...';
        btn.disabled = true;

        setTimeout(() => {
            // Mock Auth Success
            console.log(`Login attempt: ${email}`);

            // Store mock token
            localStorage.setItem('stockx_token', 'mock-jwt-token-12345');

            // Redirect to Dashboard
            window.location.href = 'dashboard.html';
        }, 1000);
    });
});
