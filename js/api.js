/**
 * Blynk Cloud REST API Helper
 */
const BlynkAPI = {
    getUrl(action, params) {
        const query = new URLSearchParams({
            token: BLYNK_CONFIG.DEVICE_TOKEN,
            ...params
        });
        return `${BLYNK_CONFIG.SERVER_URL}/${action}?${query.toString()}`;
    },

    async getPin(pin) {
        const url = `${BLYNK_CONFIG.SERVER_URL}/get?token=${encodeURIComponent(BLYNK_CONFIG.DEVICE_TOKEN)}&${pin}`;
        const response = await fetch(url, { cache: "no-store" });
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ไม่สามารถเชื่อมต่อ ${pin}`);
        }
        const text = await response.text();
        return text.trim();
    },

    async updatePin(pin, value) {
        const url = `${BLYNK_CONFIG.SERVER_URL}/update?token=${encodeURIComponent(BLYNK_CONFIG.DEVICE_TOKEN)}&${pin}=${encodeURIComponent(value)}`;
        const response = await fetch(url, { cache: "no-store" });
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ไม่สามารถอัปเดต ${pin}`);
        }
        return true;
    },

    async isHardwareConnected() {
        try {
            const url = `${BLYNK_CONFIG.SERVER_URL}/isHardwareConnected?token=${encodeURIComponent(BLYNK_CONFIG.DEVICE_TOKEN)}`;
            const response = await fetch(url, { cache: "no-store" });
            if (!response.ok) return false;
            const text = await response.text();
            return text.trim().toLowerCase() === "true";
        } catch {
            return false;
        }
    }
};
