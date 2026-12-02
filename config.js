// ============================================================
// ตั้งค่า Google OAuth 2.0 Client ID สำหรับ Login ด้วย Google จริง
// วิธีรับ Client ID ฟรี (2 นาที):
// 1. ไปที่ https://console.cloud.google.com/apis/credentials
// 2. กด Create Credentials -> OAuth client ID -> Web application
// 3. ช่อง Authorized JavaScript origins ใส่โดเมน GitHub Pages ของคุณ
//    เช่น https://username.github.io (และ/หรือ http://localhost:8080)
// 4. นำ Client ID (ลงท้ายด้วย .apps.googleusercontent.com) มาวางด้านล่าง
// ============================================================
window.SMART_SHOPPING_CONFIG = {
  GOOGLE_CLIENT_ID: ""
};
