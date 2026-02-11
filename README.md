# 
> [!NOTE]
> # Medical Laboratory System

# สมาชิกกลุ่ม


| รหัสนิสิต | ชื่อ - นามสกุล | หน้าที่ |
|---|---|---|
| 67022221 | นายศิริศักดิ์ งามเอกอุดมพงศ์ | Backend |
| 67022311 | นายสิปปกรณ์ วรรณารักษ์ | Backend |
| 67024919 | นายสาวปัฐมาภรณ์ กองแปง | Frontend |
| 67024953 | นายสิรวิชญ์ ดวงแก้ว | Frontend |
| 67026326 | นางสาวสโรชา ช้างทอง | Frontend |

## 1.การ Clone Project
```
git clone https://github.com/KafewSirisak/Project.git
```
## 2.ติดตั้ง Dependencies
เปิด Terminal / Command Prompt แล้วรันคำสั่ง:
```
cd Server
npm install
```
## 3.ฐานข้อมูล (Database Schema)

![Image](Database%20Schema.png)

## 4. ตั้งค่า Environment Variables
4.1 สร้างไฟล์ .env
```
ในโฟลเดอร์ Server สร้างไฟล์ชื่อ .env
```
4.2 กรอกข้อมูล Configuration
```
// Server Configuration
PORT = 3000

// Database Configuration
host=localhost
user=root
pass=
dbname=patient
```
## 5. Add/Delete/Edit User
### การรันระบบ (Launch Website)
1.ในโฟลเดอร์ Server รันคำสั่ง:
```
npm run dev
```
2.เข้าใช้งานผ่าน Browser ที่ URL: http://localhost:3000
## 6.คู่มือการใช้งานเว็ปไซต์
[Guidebook PDF](Guidebook.pdf)




















