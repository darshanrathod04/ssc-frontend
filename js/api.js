/**
 * SCC CENTRAL API CLIENT
 *
 * Every request to the backend MUST go through SCCApi so that:
 *  - the base URL comes from config.js (no hardcoded hosts),
 *  - the JWT token from the current session is attached automatically,
 *  - errors always surface as { status, message } objects.
 *
 * Requires: config.js must be loaded first.
 */
(function () {
    const CONFIG = window.SCC_CONFIG;

    /** Reads the unified session created at login. */
    function getSession() {
        try {
            return JSON.parse(localStorage.getItem("scc_user")) || null;
        } catch {
            return null;
        }
    }

    function buildHeaders(extra) {
        const headers = Object.assign(
            { "Content-Type": "application/json" },
            extra || {}
        );

        const session = getSession();
        if (session && session.token) {
            headers["Authorization"] = "Bearer " + session.token;
        }

        return headers;
    }

    async function request(method, path, body, extraHeaders) {
        const url = CONFIG.API_BASE_URL + path;

        const options = {
            method: method,
            headers: buildHeaders(extraHeaders)
        };

        if (body !== undefined && body !== null) {
            options.body = body instanceof FormData ? body : JSON.stringify(body);
        }

        let response;
        try {
            response = await fetch(url, options);
        } catch (networkError) {
            const err = new Error(
                "Unable to reach the backend server (" + CONFIG.API_BASE_URL + "). " +
                "It may be starting up (cold start) or offline."
            );
            err.cause = networkError;
            throw err;
        }

        const contentType = response.headers.get("content-type") || "";
        const payload = contentType.includes("application/json")
            ? await response.json()
            : await response.text();

        if (!response.ok) {
            const err = new Error(
                (payload && payload.message) ||
                "Request failed with status " + response.status
            );
            err.status = response.status;
            err.payload = payload;
            throw err;
        }

        return payload;
    }

    window.SCCApi = {
        get: (path) => request("GET", path),

        post: (path, body) => request("POST", path, body),

        put: (path, body) => request("PUT", path, body),

        patch: (path, body) => request("PATCH", path, body),

        delete: (path) => request("DELETE", path),

        /** Multipart upload helper (e.g. signature image). */
        upload: (path, formData) =>
            request("POST", path, formData, {}), // browser sets multipart content-type

        getSession,
        config: CONFIG
    };

    /**
     * Shorthand globals used across legacy scripts.
     * SCC_API_BASE   -> REST API root      (e.g. https://host/api)
     * SCC_IMAGE_BASE -> static assets root (e.g. https://host)
     */
    window.SCC_API_BASE = CONFIG.API_BASE_URL;
    window.SCC_IMAGE_BASE = CONFIG.IMAGE_BASE_URL;
})();
