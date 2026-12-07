/**
 * SCC GLOBAL CONFIGURATION
 * Single source of truth for environment-specific values.
 *
 * Usage: include this file BEFORE any other script that uses SCC_CONFIG.
 *   <script src="../js/config.js"></script>
 *
 * To point the site at a different backend (e.g. local Spring Boot while
 * developing), define window.SCC_OVERRIDE before this script loads, or just
 * edit API_BASE_URL below.
 */
const SCC_CONFIG = {
    // REST API base URL - no trailing slash
    API_BASE_URL: "https://scc-r1co.onrender.com/api",

    // Static image base (signature uploads etc.) - no trailing slash
    IMAGE_BASE_URL: "https://scc-r1co.onrender.com"
};

// Allow runtime override without editing this file
if (typeof window !== "undefined" && window.SCC_OVERRIDE) {
    Object.assign(SCC_CONFIG, window.SCC_OVERRIDE);
}

window.SCC_CONFIG = SCC_CONFIG;
