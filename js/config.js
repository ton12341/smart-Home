/**
 * Blynk API Configuration
 * แยก API Key และค่าเชื่อมต่อออกจากไฟล์หลักเพื่อความปลอดภัยและสะดวกในการแก้ไข
 */
const BLYNK_CONFIG = {
    TEMPLATE_ID: "TMPL687MA5krK",
    TEMPLATE_NAME: "IOT1",
    SERVER_URL: "https://sgp1.blynk.cloud/external/api",
    // นำ Device Token จาก Blynk Console มาใส่แทนที่ตรงนี้
    DEVICE_TOKEN: "i6d81EeY0oPKVkUuG-HUWN5ZYRiPlUx2",
    PINS: {
        USER: "V0",          // Username สำหรับ Login
        PASSWORD: "V1",      // Password สำหรับ Login
        LED1: "V2",          // สถานะไฟอัตโนมัติ (กลางคืนเปิด / ตอนเช้าปิด)
        BATHROOM: "V5",      // ไฟห้องน้ำ (เปิด/ปิด)
        BEDROOM: "V7",       // ไฟห้องนอน (เปิด/ปิด)
        TEMP2: "V10"         // อุณหภูมิ
    },
    SESSION: {
        COOKIE_NAME: "iot1_auth_session",
        TIMEOUT_MINUTES: 30, // เซสชันและคุกกี้หมดอายุภายใน 30 นาที
        POLL_INTERVAL_MS: 3000 // อัปเดตข้อมูล Real-time ทุก 3 วินาที
    }
};