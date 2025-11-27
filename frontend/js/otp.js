/**
 * OTP Page Script
 */

document.addEventListener('DOMContentLoaded', () => {
    const otpForm = document.getElementById('otpForm');

    // Get email from URL if present
    const urlParams = new URLSearchParams(window.location.search);
    const email = urlParams.get('email');
    if (email) {
        document.getElementById('userEmail').innerText = email;
    }

    otpForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const otp = document.getElementById('otp').value;
        const btn = otpForm.querySelector('button[type="submit"]');

        if (otp.length !== 6) {
            alert('Please enter a valid 6-digit code');
            return;
        }

        // Simulate Loading
        btn.innerText = 'Verifying...';
        btn.disabled = true;

        setTimeout(() => {
            console.log(`OTP Verified: ${otp}`);
            // Store mock token
            localStorage.setItem('stockx_token', 'mock-jwt-token-signup');

            // Redirect to Dashboard
            window.location.href = 'dashboard.html';
        }, 1000);
    });
});
