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

## การตรวจสอบโควต้าเมื่อสลับบัญชี

Gemini-chan ตรวจสอบตัวระบุบัญชีที่ Antigravity ใช้งานอยู่ทุก 5 นาที เมื่อพบการเปลี่ยน Google Account จะล้างโควต้าและ Cache ของบัญชีก่อนหน้าทันที แล้วเรียก `agy usage --json` เพื่ออ่านข้อมูลใหม่ หากมีการสลับบัญชีระหว่างที่คำสั่งกำลังทำงาน จะทิ้งผลลัพธ์ชุดนั้นและอ่านใหม่อีกครั้ง Cache จะถูกนำกลับมาใช้หลังเปิดโปรแกรมใหม่ได้เฉพาะเมื่อ Fingerprint ของบัญชีตรงกัน โดยจัดเก็บเฉพาะค่า Hash ไม่เก็บอีเมลหรือ Credential ดิบ ระบบอ่านและอัปเดต Quota ตามรอบทุก 5 นาทีเช่นกัน รวมถึงเมื่อเริ่ม Sidecar เมื่อจบ Turn และเมื่อกด Refresh ด้วยตนเอง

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

Fork นี้ใช้ GitHub Actions ตรวจสอบ Upstream ทุก 6 ชั่วโมง และสร้าง Pull Request ใน Fork ของเราเพื่อให้ตรวจสอบก่อนรวมเข้า main โดยอัตโนมัติจะไม่เขียนทับ main และไม่ Merge เอง ระบบคงเลขเวอร์ชันผลิตภัณฑ์ของเราไว้ ทดสอบชุดทดสอบก่อนเปิด PR และหากพบ Conflict จะหยุดการซิงก์และแจ้งรายการไฟล์ใน Actions Summary (พร้อมเปิด Issue หาก Repository เปิดใช้ Issues)

ดูนโยบายและวิธีทำงานได้ที่ [UPSTREAM.md](UPSTREAM.md)

## เครดิตและ License

Source Code คง License MIT ตามต้นฉบับ ส่วน Character Artwork และ Preview ยังคงข้อกำหนดการใช้งานของผู้สร้างเดิม โปรดอ่าน [LICENSE](LICENSE) ก่อนนำ Asset ไปใช้
