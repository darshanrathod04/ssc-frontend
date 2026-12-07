/**
 * SCC GLOBAL SESSION PROTOCOL
 * Professional-grade safe identity synchronization.
 *
 * The unified session lives in localStorage under "scc_user" as one JSON
 * object: { token, fullName, email, role, id, xp, profileImage }.
 */
const SessionManager = {
    init() {
        document.addEventListener("DOMContentLoaded", () => {
            this.syncIdentity();
            this.handleNavigation();
        });
    },

    getSession() {
        try {
            return JSON.parse(localStorage.getItem('scc_user')) || null;
        } catch {
            return null;
        }
    },

    logout() {
        localStorage.removeItem('scc_user');
        window.location.href = '../auth/login.html';
    },

    syncIdentity() {
        const session = this.getSession();

        // Safe check for main.html line 96 fix
        const userDisplay = document.getElementById('userNameDisplay') ||
                            document.getElementById('user-name-display');

        if (userDisplay && session && session.fullName) {
            userDisplay.innerText = session.fullName;
        }

        // Safe check for Navbar recognition
        const authContainer = document.getElementById('auth-status');
        if (authContainer && session) {
            authContainer.innerHTML = `
                <span class="text-cyan-400 font-black mr-4 text-[10px] tracking-[0.3em] uppercase">
                    Recognized: ${session.fullName}
                </span>
                <button id="logoutBtn" class="px-5 py-2 glass border-white/5 text-slate-400 uppercase text-[9px] tracking-widest hover:text-red-400 transition-all rounded-xl">
                    Terminate Session
                </button>
            `;

            document.getElementById('logoutBtn')?.addEventListener('click', () => {
                this.logout();
            });
        }
    },

    handleNavigation() {
        // Safe check for Organizer-only sections
        const postSection = document.getElementById('postFormSection') ||
                            document.getElementById('internshipPostSection');
        const session = this.getSession();

        if (postSection) {
            postSection.style.display = (session && session.role === 'ORGANIZER') ? 'block' : 'none';
        }
    }
};

SessionManager.init();