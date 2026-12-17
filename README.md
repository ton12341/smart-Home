# IOT1 Smart Home Dashboard (Blynk Cloud)

เว็บแอปพลิเคชันสำหรับควบคุมและตรวจสอบสถานะบ้านอัจฉริยะ เชื่อมต่อผ่าน Blynk Cloud REST API

## โครงสร้างไฟล์
```
smart_home_blynk/
├── index.html          # หน้าเข้าสู่ระบบ (ตรวจสอบ User V0 / Password V1)
├── dashboard.html      # หน้าแผงควบคุม Smart Home
├── css/
│   └── style.css       # สไตล์ธีมสีฟ้า Smart Home
├── js/
│   ├── config.js       # ไฟล์แยก API Key (DEVICE_TOKEN) และตั้งค่า Virtual Pins
│   ├── auth.js         # จัดการ Cookie / Session และการหมดอายุ
│   └── api.js          # ฟังก์ชันเชื่อมต่อ Blynk Cloud REST API
└── README.md
```

## วิธีการตั้งค่าและใช้งาน
1. เปิดไฟล์ `js/config.js`
2. นำ **Device Token** จาก Blynk Console มาแทนที่คำว่า `YOUR_DEVICE_TOKEN_HERE`
3. ตรวจสอบ Virtual Pin ใน Blynk ให้ตรงกับที่ตั้งค่าไว้:
   - `V0` : Username (String)
   - `V1` : Password (String)
   - `V2` : LED1 (ไฟอัตโนมัติ เปิดตอนกลางคืน 18:00-05:59 / ปิดตอนเช้า 06:00-17:59)
   - `V5` : Bathroom (เปิด/ปิด ไฟห้องน้ำ)
   - `V7` : Bedroom (เปิด/ปิด ไฟห้องนอน)
   - `V10`: temp2 (อุณหภูมิ °C)
4. เปิดไฟล์ `index.html` ผ่าน Web Server (เช่น Live Server ใน VS Code หรือโฮสต์บนเว็บเซิร์ฟเวอร์) เพื่อใช้งาน Cookie และ Session ได้อย่างสมบูรณ์
"# test-3" 
"smart-Home" 
