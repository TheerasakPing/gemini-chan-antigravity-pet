# Gemini-chan — Thai Localization Fork

นี่คือ Fork ภาษาไทยของ [Gemini-chan Antigravity Pet](https://github.com/OrangeOrcaDraws/gemini-chan-antigravity-pet) โดยคงความสามารถเดิมและเพิ่มการแปลภาษาไทย

## ภาษา

- English
- 中文
- 日本語
- ไทย

เลือกภาษาไทยได้จาก **Settings → General → Language** และเมนูของ Desktop Pet

## ความสามารถ

- Desktop Pet พร้อม Animation 29 สถานะ
- Antigravity Lifecycle Hooks 6 จุด
- Model Quota Monitor
- Context Monitor และ Context Ring
- Desktop Floating Pet และ Dual Rings
- คำพูดตัวละคร ปฏิกิริยา และข้อความเล่นของเล่นภาษาไทย
- ปรับการแสดงผลและตั้งค่าร่วมระหว่าง Sidebar กับ Desktop

## ติดตั้ง Fork นี้

```bash
agy plugin install https://github.com/TheerasakPing/gemini-chan-antigravity-pet
```

## พัฒนาในเครื่อง

ต้องใช้ Node.js 22.12 ขึ้นไป

```bash
git clone https://github.com/TheerasakPing/gemini-chan-antigravity-pet.git
cd gemini-chan-antigravity-pet
node --test tests/plugin.test.mjs
```

## การอัปเดตจากต้นฉบับ

Fork นี้ตั้งค่า `upstream` เป็น Repository ต้นฉบับ และใช้ GitHub Actions ซิงก์ `upstream/main` เข้ามาทุกวัน หากไม่มี Conflict จะ Merge และ Push เข้า Fork ให้อัตโนมัติ หากมี Conflict จะไม่เขียนทับไฟล์ แต่เปิด Issue ใน Fork เพื่อให้ตรวจสอบ

ดูรายละเอียดใน [UPSTREAM.md](UPSTREAM.md)

## เครดิตและ License

Source Code คง License MIT ตามต้นฉบับ ส่วน Character Artwork และ Preview ยังคงข้อกำหนดการใช้งานของผู้สร้างเดิม โปรดอ่าน [LICENSE](LICENSE) ก่อนนำ Asset ไปใช้
