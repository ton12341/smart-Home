/**
 * Session & Cookie Management
 * จัดการการยืนยันตัวตน เซสชัน และคุกกี้หมดอายุ
 */
const AuthService = {
    setSession(username) {
        const now = Date.now();
        const expiresMs = now + BLYNK_CONFIG.SESSION.TIMEOUT_MINUTES * 60 * 1000;
        const expiresDate = new Date(expiresMs).toUTCString();

        // สร้าง Cookie พร้อมกำหนดเวลาหมดอายุ
        document.cookie = `${BLYNK_CONFIG.SESSION.COOKIE_NAME}=${encodeURIComponent(username)}; expires=${expiresDate}; path=/; SameSite=Lax`;

        // เก็บข้อมูลใน sessionStorage เพื่อตรวจสอบคู่กัน
        sessionStorage.setItem("iot1_user", username);
        sessionStorage.setItem("iot1_expires", expiresMs.toString());
    },

    getCookie(name) {
        const value = `; ${document.cookie}`;
        const parts = value.split(`; ${name}=`);
        if (parts.length === 2) return decodeURIComponent(parts.pop().split(";").shift());
        return null;
    },

    isAuthenticated() {
        const cookieUser = this.getCookie(BLYNK_CONFIG.SESSION.COOKIE_NAME);
        const sessionUser = sessionStorage.getItem("iot1_user");
        const expires = parseInt(sessionStorage.getItem("iot1_expires") || "0", 10);

        if (!cookieUser || !sessionUser || cookieUser !== sessionUser) {
            return false;
        }
        if (Date.now() > expires) {
            this.logout(false);
            return false;
        }
        return true;
    },

    getRemainingSeconds() {
        const expires = parseInt(sessionStorage.getItem("iot1_expires") || "0", 10);
        const diff = Math.floor((expires - Date.now()) / 1000);
        return diff > 0 ? diff : 0;
    },

    getCurrentUser() {
        return this.getCookie(BLYNK_CONFIG.SESSION.COOKIE_NAME) || "User";
    },

    logout(redirect = true, reason = "") {
        document.cookie = `${BLYNK_CONFIG.SESSION.COOKIE_NAME}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; SameSite=Lax`;
        sessionStorage.removeItem("iot1_user");
        sessionStorage.removeItem("iot1_expires");
        if (redirect) {
            const query = reason ? `?msg=${encodeURIComponent(reason)}` : "";
            window.location.href = `index.html${query}`;
        }
    },

    requireAuth() {
        if (!this.isAuthenticated()) {
            this.logout(true, "session_expired");
        }
    }
};
