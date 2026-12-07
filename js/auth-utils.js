// SCC SESSION PROTOCOL: Secure Logout
// Uses the unified "scc_user" session (single source of truth).
function logoutUser() {
    // 1. Clear the unified session node from the browser
    localStorage.removeItem('scc_user');

    // 2. Redirect to landing or login page
    window.location.href = '../auth/login.html';
}

// Attach to any logout button in your Navbar
document.addEventListener("DOMContentLoaded", () => {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            logoutUser();
        });
    }
});