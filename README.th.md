# Gemini-chan สำหรับ Google Antigravity — คู่มือภาษาไทย

นี่คือ Fork ของ [Gemini-chan](https://github.com/OrangeOrcaDraws/gemini-chan-antigravity-pet) ที่ดูแลโดย TheerasakPing โดยเพิ่มการรองรับ Windows 11 และภาษาไทย พร้อมรักษาความสามารถหลักและเครดิตของโครงการต้นฉบับ

<p align="center">
  <img src="assets/logo.png" alt="Gemini-chan" width="104" />
</p>

## คุณสมบัติหลัก

- **Sidebar Plugin และ Desktop Pet:** แสดง Gemini-chan ในแถบด้านข้างของ Antigravity และเลือกเปิดหน้าต่างตัวละครลอยบนเดสก์ท็อปผ่าน Electron ได้
- **ภาพเคลื่อนไหว 37 สถานะ:** ใช้ภาพเคลื่อนไหว WebM แบบ VP9 พื้นหลังโปร่งใส พร้อมภาพ PNG สำรอง
- **วงแหวนโควตาและบริบท:** ติดตามโควตาโมเดล Gemini, Claude และ GPT ทั้งช่วง 5 ชั่วโมงและรายสัปดาห์ พร้อมแสดงการใช้ Context ของบทสนทนาปัจจุบัน
- **แสดงผลแยกอิสระ:** เลือกแสดงตัวละคร วงแหวน Quota และวงแหวน Context แยกกันได้ รวมถึงโหมดแสดงเฉพาะวงแหวน
- **ตั้งค่าภาษา:** รองรับ English, 简体中文, 繁體中文, 日本語 และภาษาไทย เปลี่ยนได้จาก Settings หรือเมนู Desktop
- **ท่าทางและการโต้ตอบ:** ลูบหัว ลากตัวละคร ป้อนโทเคน เล่นของเล่น Feather Wand และ Yarn Ball รวมถึงตรึงท่าทางที่ต้องการ
- **กิจวัตรและชุดแต่งกาย:** เปลี่ยนท่าทางตามช่วงเวลาและเลือกชุด Starlight Pajamas ได้
- **ทำงานในเครื่อง:** Hook, การอ่าน Context และข้อมูลโควตาทำงานภายในเครื่อง ไม่เพิ่ม Token ลงใน Prompt ของโมเดล
- **รองรับ Windows 11:** มีตัวติดตั้ง PowerShell, Desktop CLI, การลงทะเบียนปลั๊กอิน และการจัดการหน้าต่าง Taskbar

## ความต้องการของระบบ

- แอป Antigravity Desktop ที่รองรับ Plugin Sidecar
- Node.js **22.12.0 ขึ้นไป**
- Antigravity CLI (agy) ที่ติดตั้งและลงชื่อเข้าใช้แล้ว
- สำหรับการตรวจสอบโควตาผ่านคำสั่ง agy usage --json แนะนำ CLI รุ่น 1.5.22 ขึ้นไป
- สำหรับ Desktop Pet ต้องติดตั้ง Electron Runtime ผ่านขั้นตอนติดตั้งด้านล่าง

## ติดตั้ง

### Windows 11

เปิด PowerShell ในโฟลเดอร์ที่ต้องการ แล้วรัน:

~~~powershell
git clone https://github.com/TheerasakPing/gemini-chan-antigravity-pet.git
cd gemini-chan-antigravity-pet
npm --prefix desktop ci
node scripts/install.mjs
~~~

### ตรวจสอบ Desktop GUI บน Windows 11 จริง

หลังติดตั้ง Dependency แล้ว ให้เปิด PowerShell ใน **Windows 11 Desktop Session ที่ลงชื่อเข้าใช้แล้ว** (ไม่ใช่ Windows Service หรือ Session ที่ไม่มีหน้าจอ) จากโฟลเดอร์ Repository แล้วรัน:

~~~powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\windows-11-gui-smoke.ps1
~~~

สคริปต์จะตรวจ Windows build, Node.js, ติดตั้ง/เรียก Electron, เปิด Desktop Pet, ตรวจหน้าต่าง Native ที่มองเห็นได้, ตรวจ Log ของ Renderer และปิดโปรแกรมอย่างสะอาด ข้อมูลทดสอบถูกแยกไว้ในโฟลเดอร์ชั่วคราวและไม่แก้การตั้งค่า Gemini-chan ที่ใช้งานจริง

ผลที่ผ่านต้องแสดง:

~~~text
PASS: Windows 11 native GUI startup, visible window, renderer initialization, and clean shutdown.
~~~

หากไม่ผ่าน ให้เก็บข้อความ Error และไฟล์ `desktop.log` ในโฟลเดอร์ชั่วคราวเพื่อใช้วิเคราะห์ก่อนเผยแพร่

หาก PowerShell ปฏิเสธการเรียกใช้สคริปต์ติดตั้ง ให้ใช้คำสั่ง:

~~~powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\install.ps1
~~~

ตัวติดตั้งจะคัดลอก Plugin ไปยังโฟลเดอร์มาตรฐาน:

~~~text
%USERPROFILE%\.gemini\config\plugins\gemini-chan\
~~~

และลงทะเบียน Plugin กับการตั้งค่า Antigravity ที่ตรวจพบ รวมถึง T3 Code ACP Config ที่รองรับ โดยจะไม่เขียนทับการตั้งค่าอื่นที่ไม่เกี่ยวข้อง

หากตัวติดตั้งตรวจไม่พบโฟลเดอร์กำหนดค่าของ T3 Code โดยอัตโนมัติ สามารถระบุโฟลเดอร์จริงได้โดยตรง ตัวอย่าง PowerShell:

~~~powershell
$configDir = "C:\path\to\your\antigravity\config"
node scripts/install.mjs --register-config $configDir
~~~

เปลี่ยนค่า `$configDir` ให้เป็นตำแหน่ง Antigravity config ของ T3 Code ที่ใช้งานจริง คำสั่งนี้จะเพิ่มรายการ Plugin ใน `plugins.json` โดยรักษารายการตั้งค่าอื่นไว้

ตัวเลือกของตัวติดตั้ง:

- `--register-config <config-dir>`: ลงทะเบียน Plugin ในโฟลเดอร์กำหนดค่าที่ระบุ สามารถใช้ซ้ำเพื่อระบุหลายโฟลเดอร์ได้
- `--t3-code`: เปิดการค้นหา T3 Code config อัตโนมัติ (ค่าเริ่มต้น)
- `--no-t3-code`: ปิดการค้นหา T3 Code อัตโนมัติ แต่ยังใช้โฟลเดอร์ที่ระบุด้วย `--register-config` ได้
- `--help`: แสดงวิธีใช้และตัวเลือกทั้งหมด

ตัวอย่างติดตั้งโดยไม่ค้นหา T3 Code อัตโนมัติ:

~~~powershell
node scripts/install.mjs --no-t3-code
~~~

### macOS และ Linux

~~~sh
git clone https://github.com/TheerasakPing/gemini-chan-antigravity-pet.git
cd gemini-chan-antigravity-pet
./scripts/install.sh
~~~

หรือใช้ Antigravity CLI:

~~~sh
agy plugin install https://github.com/TheerasakPing/gemini-chan-antigravity-pet
~~~

หลังติดตั้งให้ปิดและเปิด Antigravity ใหม่ จากนั้นไปที่ Overview → Plugins → Gemini-chan เพื่อเปิดแผง Sidebar

## เริ่มและควบคุม Desktop Pet

ติดตั้ง Electron Runtime จากโฟลเดอร์ Repository:

~~~sh
npm --prefix desktop ci
~~~

เริ่ม Desktop Pet:

~~~sh
node scripts/start-desktop.mjs start
~~~

ตรวจสอบสถานะ:

~~~sh
node scripts/start-desktop.mjs status --json
~~~

หยุดการทำงาน:

~~~sh
node scripts/start-desktop.mjs stop
~~~

สลับสถานะ:

~~~sh
node scripts/start-desktop.mjs toggle
~~~

สามารถใช้คำสั่งย่อได้เช่นกัน:

~~~sh
npm run desktop -- start
npm run desktop -- status --json
npm run desktop -- stop
~~~

### ตั้งค่า Auto-Start

เปิด Gemini-chan ใน Sidebar แล้วไปที่ **Settings → Desktop Display → Auto-Start with Antigravity** เพื่อให้ Desktop Pet เริ่มทำงานพร้อม Antigravity

บน Windows สามารถควบคุมไอคอนบน Taskbar แยกจากหน้าต่าง Overlay ได้ด้วย **Show Taskbar Icon** ส่วน macOS ใช้ **Show Dock Icon**

## การควบคุมและคีย์ลัด

- คลิกตัวละครเพื่อ **ลูบหัว** และสลับการแสดงวงแหวนตามการตั้งค่า
- ลากตัวละครหรือวงแหวนเพื่อย้ายตำแหน่ง
- คลิกขวาเพื่อเปิดเมนูคำสั่ง
- กด **Ctrl + Shift + G** บน Windows/Linux หรือ **⌘ + ⇧ + G** บน macOS เพื่อซ่อนหรือแสดง Desktop Pet
- ใช้เมนู System Tray เพื่อซ่อน แสดง หรือออกจากโปรแกรม
- เลือก **Reset Desktop Positions** เพื่อคืนตำแหน่งเริ่มต้น
- เลือก **Close All Desktop Windows** เพื่อปิดหน้าต่าง Desktop ทั้งหมด

## โหมดการแสดงผลและวงแหวนคู่

ไปที่ **Settings → Desktop Display** หรือเมนูคลิกขวาบน Desktop Pet เพื่อเปิด/ปิดรายการต่อไปนี้แยกกัน:

- **Show Pet:** แสดงตัวละคร Gemini-chan
- **Show Quota Ring:** แสดงวงแหวนโควตาโมเดล
- **Show Context Ring:** แสดงวงแหวนปริมาณ Context

สามารถเปิดเฉพาะวงแหวนโดยซ่อนตัวละครได้ วงแหวนทั้งสองสามารถลากแยกตำแหน่งกันได้ และจะเริ่มต้นโดยวางอยู่ใกล้ตัวละครจนกว่าจะลากไปตำแหน่งใหม่

## การติดตามโควตาโมเดล (Model Quotas)

วงแหวน Quota แสดงการใช้งานโมเดลตามช่วงเวลา 5 ชั่วโมงหรือรายสัปดาห์ โดยเลือกกลุ่มโมเดลและช่วงเวลาจากการ์ด **Model Quotas** ใน Sidebar หรือจากเมนู Desktop

ระบบอ่านข้อมูลผ่าน:

~~~sh
agy usage --json
~~~

หาก Antigravity CLI รุ่นเก่าไม่รองรับคำสั่งย่อย usage ระบบจะลองใช้:

~~~sh
agy -p /usage --output-format json
~~~

ระบบจะอัปเดตเมื่อเริ่มทำงาน เมื่อ Agent จบ Turn เมื่อผู้ใช้สั่ง Refresh และตามรอบเวลาที่กำหนด หากอ่านข้อมูลไม่สำเร็จจะคงค่าล่าสุดที่อ่านได้ของบัญชีเดิมไว้ชั่วคราว

### การแยกข้อมูลเมื่อเปลี่ยน Google Account

ระบบตรวจสอบ Fingerprint ของบัญชี Antigravity CLI เมื่อพบว่ามีการเปลี่ยนบัญชี จะล้าง Quota และ Cache ของบัญชีก่อนหน้าก่อนขอข้อมูลใหม่ ผลลัพธ์จากคำขอที่เริ่มด้วยบัญชีเดิมแต่กลับมาหลังจากเปลี่ยนบัญชีจะไม่ถูกนำมาใช้

Cache ที่บันทึกไว้จะถูกนำกลับมาใช้หลังเปิดโปรแกรมใหม่ได้เฉพาะเมื่อ Fingerprint ตรงกับบัญชีปัจจุบัน โดยใช้ค่า Hash แบบทางเดียว ไม่บันทึกอีเมลหรือ Credential ดิบลงใน Snapshot

## การติดตาม Context (CTX)

การ์ด Context ใน Sidebar แสดง:
- โมเดลที่กำลังใช้งาน
- จำนวน Token ที่ใช้และขีดจำกัด Context
- สัดส่วนการใช้ Context แยกตามประเภท
- Cache Hit Rate
- ค่าการใช้งานในรูปเปอร์เซ็นต์หรือจำนวน Token

เปิด **Show Context Ring** เพื่อแสดงวงแหวน CTX บน Desktop และคลิกวงแหวนเพื่อเปิดการ์ดรายละเอียด

CTX ติดตามบทสนทนาที่เปิดอยู่ใน Sidebar จากข้อมูลภายในเครื่อง หากยังไม่มีข้อมูลจาก Sidebar จะใช้ Transcript ล่าสุดในเครื่องเป็นข้อมูลสำรอง

## ปฏิกิริยา ของเล่น และกิจวัตร

- **ลูบหัว:** คลิกซ้ายที่ตัวละครเพื่อแสดงปฏิกิริยา
- **ลากตัวละคร:** ลากเพื่อย้ายตำแหน่ง โดยตัวละครจะแสดงท่าทางขณะถูกลาก
- **Feed Tokens:** เลือกจากเมนูเพื่อให้ตัวละครกินโทเคน
- **Feather Wand:** ใช้เมาส์เคลื่อนที่ใกล้ตัวละครเพื่อชวนเล่น
- **Yarn Ball:** เลือกลูกไหมพรมเพื่อให้ตัวละครเล่น
- **Pin Action:** ตรึงท่าทางที่ต้องการ และเลือก **Auto** เพื่อกลับไปติดตามสถานะ Agent
- **Quiet Bubbles:** ลดความถี่ของข้อความพูดคุยอัตโนมัติ
- **Sound Effects:** เปิดหรือปิดเสียงประกอบ

ระบบกิจวัตรแบ่งช่วงเวลาท้องถิ่นโดยประมาณเป็นเช้า 06:00 น., กลางวัน 11:00 น., เย็น 17:00 น. และกลางคืน 22:00 น. สถานะการทำงานและท่าทางที่ผู้ใช้ตรึงไว้จะมีลำดับความสำคัญเหนือกิจวัตร

## สถานะภาพเคลื่อนไหวทั้ง 37 แบบ

| สถานะ | ความหมาย |
| --- | --- |
| idle | พักรอคำสั่ง |
| thinking | Agent กำลังคิด |
| coding | กำลังเขียนหรือแก้ไขโค้ด |
| holo_desk | ทำงานที่โต๊ะโฮโลแกรม |
| holo_panels | จัดการแผงข้อมูลโฮโลแกรม |
| reading | กำลังอ่านไฟล์หรือข้อมูล |
| wrench | กำลังรันคำสั่ง Terminal |
| notes | กำลังจดบันทึก |
| brainstorm | กำลังระดมความคิด |
| dangling | ห้อยขาขณะถูกลาก |
| eat_tokens | กินโทเคน |
| edge_peek | แอบมองจากขอบหน้าจอ |
| running | กำลังเล่น |
| done | ทำงานสำเร็จ |
| error | เกิดข้อผิดพลาด |
| low_quota | โควตาเหลือน้อย |
| petting | กำลังถูกลูบหัว |
| pout_turn | งอนแล้วหันหนี |
| reset_hype | โควตากลับมาเพียงพอ |
| searching | กำลังค้นหาข้อมูล |
| sweat | กำลังเร่งมือหรือเจอปัญหา |
| sleeping | กำลังหลับ |
| proud | ภูมิใจในผลงาน |
| spin | หมุนตัว |
| wave | โบกมือทักทาย |
| coffee | พักดื่มกาแฟ |
| music | ฟังเพลง |
| waiting | กำลังรอ |
| magic | แสดงเวทมนตร์ |
| morning_stretch | ยืดเส้นยืดสายตอนเช้า |
| noon_wrist_stretch | ยืดข้อมือช่วงพักกลางวัน |
| evening_lamp | เปิดโคมไฟยามเย็น |
| bedtime_blanket | ห่มผ้าก่อนนอน |
| planet_flick | ดีดดาวเคราะห์ |
| pet_nuzzle | เอาหน้าซบมือ |
| head_tilt_wait | เอียงคอรอฟัง |
| quota_half | โควตาอยู่ระหว่าง 25–50% |

## การปรับแต่งข้อความตัวละคร

สร้างไฟล์ **custom-quotes.json** ในโฟลเดอร์ข้อมูลของ Gemini-chan:
- Windows: **%USERPROFILE%\.antigravity-gemini-chan\**
- macOS/Linux: **~/.antigravity-gemini-chan/**

ตัวอย่าง:

~~~json
{
  "states": {
    "coffee": ["ขอกาแฟอีกแก้ว แล้วไปลุยงานต่อ"],
    "petting": ["โอเค ลูบหัวอีกครั้งก็ได้"]
  }
}
~~~

หากกำหนด **GEMINI_CHAN_DATA_DIR** เป็น Absolute Path ให้เก็บไฟล์ไว้ในโฟลเดอร์นั้นแทน

## เพิ่มสถานะใหม่

1. เพิ่มภาพ PNG พื้นหลังโปร่งใสใน **assets/states/** และไฟล์ WebM ใน **assets/videos/** หากต้องการภาพเคลื่อนไหว
2. เพิ่มรายการ Action ใน **sidecars/gemini_chan/actions.json** โดยกำหนด ID, Label, กลุ่ม, Icon, ระยะเวลาเฟรม และไฟล์ภาพ
3. เพิ่มข้อความพูดใน **quotes.json** หรือไฟล์ **custom-quotes.json**
4. ติดตั้งจากโฟลเดอร์ Repository อีกครั้ง แล้วเปิด Antigravity ใหม่

## การแก้ไขปัญหา

- **ตัวละครไม่เคลื่อนไหวบน Windows:** ตรวจสอบ Windows Settings → Accessibility → Visual Effects → Animation effects หรือเปิด **Ignore Reduced Motion** ใน Settings → General
- **ไม่พบโควตา:** ตรวจสอบว่า agy อยู่ใน PATH และลงชื่อเข้าใช้บัญชี Antigravity แล้ว จากนั้นลอง **Refresh Quota**
- **Desktop Pet ไม่เริ่ม:** รัน **npm --prefix desktop ci** แล้วตรวจสอบด้วย **npx --prefix desktop electron --version**
- **ปิดหน้าต่างไม่ได้:** ใช้เมนู System Tray หรือรัน **node scripts/start-desktop.mjs stop**
- **ต้องการดูสถานะ CLI:** ใช้ **node scripts/start-desktop.mjs status --json**

## การอัปเดตจาก Upstream

การซิงก์ Upstream และการเปลี่ยนแปลงใน Fork ควรตรวจสอบผ่าน Branch และ Pull Request ก่อนรวมเข้า main เพื่อป้องกันการเขียนทับการปรับแต่งเฉพาะของ Fork ดูรายละเอียดใน [UPSTREAM.md](UPSTREAM.md)

## ความเป็นส่วนตัวและขอบเขตการทำงาน

Gemini-chan อ่านข้อมูล Antigravity เพื่อแสดงสถานะ โดยไม่แก้ไขข้อมูลต้นทาง และเขียนเฉพาะการตั้งค่า สถานะ และ Log ของตัวเองไว้ในเครื่อง โครงการไม่อัปโหลดข้อมูลผู้ใช้ การเชื่อมต่อเครือข่ายที่เป็นตัวเลือกคือการตรวจสอบ GitHub Releases เพื่อแจ้งเวอร์ชันใหม่ ซึ่งปิดได้จาก Settings

## เครดิตและสัญญาอนุญาต

Source Code ใช้สัญญาอนุญาต MIT ตามโครงการต้นฉบับ © 2026 OrangeOrcaDraws ส่วน Character Artwork และ Preview อยู่ภายใต้เงื่อนไขการใช้งานของผู้สร้าง โปรดอ่าน [LICENSE](LICENSE) ก่อนนำไปใช้


**?????????????????????????:** ?????????????????? 5 ???? ??????????????????????? Antigravity ???????????????? ????????????????? ?????????????????????????????????????????????
