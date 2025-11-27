/**
 * Signup Page Script
 */

document.addEventListener('DOMContentLoaded', () => {
    const signupForm = document.getElementById('signupForm');

    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const btn = signupForm.querySelector('button[type="submit"]');

        if (!name || !email || !password) {
            alert('Please fill in all fields');
            return;
        }

        if (password.length < 8) {
            alert('Password must be at least 8 characters');
            return;
        }

        // Simulate Loading
        btn.innerText = 'Creating Account...';
        btn.disabled = true;

        setTimeout(() => {
            console.log(`Signup attempt: ${email}`);
            // Redirect to OTP verification
            // Pass email in query param for demo purposes
            window.location.href = `otp.html?email=${encodeURIComponent(email)}`;
        }, 1000);
    });
});
