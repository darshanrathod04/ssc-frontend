/**
 * SCC AUTHENTICATION & MULTI-TIER REDIRECTION PROTOCOL
 * Version: 3.0.0 - Central API client + JWT session
 *
 * Requires: config.js and api.js loaded before this file.
 */

document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById('loginForm');
    const authContainer = document.getElementById('auth-status');

    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // 1. Capture Node Credentials
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;

            try {
                // 2. Handshake with the Backend API (via central client)
                const data = await SCCApi.post('/auth/login', { email, password });

                // 3. PERSISTENCE: Create the Unified Session Node
                //    (token is now stored so every later request is authenticated)
                const userNode = {
                    token: data.token || null,
                    fullName: data.fullName || data.name,
                    email: data.email,
                    role: data.role,
                    id: data.id || data.userId,
                    xp: data.experiencePoints || 0,
                    profileImage: data.profileImage || null
                };

                localStorage.setItem('scc_user', JSON.stringify(userNode));

                // 4. TRI-TIER REDIRECTION ENGINE
                // Priority 1: The Singular Admin (The Founder)
                // TODO(security): remove this frontend role check once the
                // backend enforces ADMIN-only access on /api/admin/** via JWT.
                const founderEmail = "darshanmrathod.2005@gmail.com";

                if (
                    userNode.email?.trim().toLowerCase() === founderEmail.toLowerCase()
                ) {
                    alert("Founder Authority Recognized. Accessing Admin Mainframe...");
                    window.location.href = '../admin/admin.html';
                }
                // Priority 2: Multi-User Organizers
                else if (userNode.role === 'ORGANIZER') {
                    alert(`Welcome, ${userNode.fullName}. Opening Organizer Dashboard...`);
                    window.location.href = '../org/organizer-dash.html';
                }
                // Priority 3: General Students
                else {
                    alert(`Student Sync Successful. Welcome to the Nexus.`);
                    window.location.href = '../student/main.html';
                }

            } catch (error) {
                console.error("Login failed:", error);
                alert("Authorization Failed: " + (error.message || "Invalid Node Credentials."));
            }
        });
    }

    // --- GLOBAL SESSION & UI SYNC ---
    const sessionData = JSON.parse(localStorage.getItem('scc_user'));

    if (sessionData && authContainer) {
        const displayName = sessionData.fullName;

        authContainer.innerHTML = `
            <div class="flex items-center gap-4">
                <span class="text-cyan-400 font-black text-[10px] tracking-widest uppercase">
                    RECOGNIZED: ${displayName}
                </span>
                <button id="logoutBtn" class="px-5 py-2 glass border-white/5 text-red-400 uppercase text-[9px] tracking-widest hover:bg-red-500 hover:text-white transition-all rounded-xl">
                    Terminate Session
                </button>
            </div>
        `;

        document.getElementById('logoutBtn').addEventListener('click', () => {
            localStorage.clear();
            alert("Session Terminated. Identity Secured.");
            window.location.href = '../auth/login.html';
        });
    }
});

/**
 * UTILITY: Local Session Verification
 */
function verifySession() {
    const user = JSON.parse(localStorage.getItem('scc_user'));
    if (!user) {
        window.location.href = '../auth/login.html';
    }
    return user;
}