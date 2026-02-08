const express = require('express');
const mysql = require('mysql2');
const path = require('path');
const app = express();

// 1. ตั้งค่าการเชื่อมต่อ HeidiSQL ของน้องจ้ะ
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', // ใส่รหัสผ่าน Heidi ของน้องนะจ๊ะ
    database: 'patient' // ชื่อ Database ที่น้องสร้างจ้ะ
});

// 2. ตั้งค่าให้ใช้ EJS จ้ะ
app.set('views', path.join(__dirname, 'View')); 
app.set('view engine', 'ejs');

// บอก Node.js ว่าไฟล์ CSS/JS อยู่ในโฟลเดอร์ 'app' จ้ะ
app.use(express.static(path.join(__dirname, '../App')));

// 3. รูทสำหรับหน้าหลัก (Dashboard) ดึงข้อมูลจากตาราง patient จ้ะ
app.get('/', (req, res) => {
    const sql = "SELECT * FROM patient";
    db.query(sql, (err, results) => {
        if (err) throw err;
        // ส่งข้อมูล results ไปที่ไฟล์ main.ejs จ้ะ
        res.render('main', { patients: results }); 
    });
});



app.listen(3000, () => console.log('Server is running on http://localhost:3000 ✨'));