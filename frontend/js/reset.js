/**
 * Reset Password Script
 */

document.addEventListener('DOMContentLoaded', () => {
    const resetForm = document.getElementById('resetForm');

    resetForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = document.getElementById('email').value;
        const btn = resetForm.querySelector('button[type="submit"]');

        if (!email) {
            alert('Please enter your email');
            return;
        }

        // Simulate Loading
        btn.innerText = 'Sending...';
        btn.disabled = true;

        setTimeout(() => {
            alert(`Reset instructions sent to ${email}`);
            // Redirect to Login
            window.location.href = 'login.html';
        }, 1000);
    });
});
