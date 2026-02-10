const express = require('express');

const path = require('path');
const router = express.Router();

const bodyParser = require('body-parser');
const pool = require('../lib/lib')

router.use(bodyParser.urlencoded({ extended: true }));

router.get('/', (req, res) => {
  res.redirect('/login');
});

router.get('/login', (req, res) => {
  res.render('login');
});

router.post('/login', (req, res) => {
  const { username, password } = req.body;

  const sql = `
    SELECT * FROM user_account 
    WHERE username = ? 
    AND password = ? 
    AND role = "Department Head"`;

  pool.query(sql, [username, password], (err, results) =>{
        if (err){
            res.render('login', {msg: 'ระบบขัดข้อง'})
        }else if (results.length == 0){
            res.render('login', {msg: 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง'})
        }else{
            res.redirect('/main');
        }
    })
});

router.get('/main', (req, res) => {
    const query = `
        SELECT p.*, o.order_datetime, o.status as order_status 
        FROM patient p
        LEFT JOIN order_request o ON p.hn = o.hn
        ORDER BY 
            CASE 
                WHEN o.status = 'กำลังตรวจ' THEN 2
                WHEN o.status = 'รอตรวจ' THEN 3
                WHEN o.status = 'ตรวจแล้ว' THEN 4
                ELSE 1 
            END ASC, o.order_datetime DESC
    `;

    pool.query(query, (err, results) => {
        if (err) throw err;
        res.render('main', { patient: results });
    });
});

router.get('/report/:hn', (req, res) => {
    const hn = req.params.hn;
    const query = "SELECT * FROM patient WHERE hn = ?";
    
    pool.query(query, [hn], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).send("Server Error");
        }
        
        if (results.length > 0) {
            res.render('Report', { p: results[0] }); 
        } else {
            res.send("ไม่พบข้อมูลคนไข้คนนี้สำหรับรายงาน");
        }
    });
});

router.get('/patient/:hn', (req, res) => {
    const hn = req.params.hn;
    
    const query = `
        SELECT p.*, h.*, 
        DATE_FORMAT(p.birthdate, '%d') as day,
        DATE_FORMAT(p.birthdate, '%m') as month,
        (DATE_FORMAT(p.birthdate, '%Y') + 543) as year
        FROM patient p
        LEFT JOIN health h ON p.hn = h.hn 
        WHERE p.hn = ?`;
    
    pool.query(query, [hn], (err, results) => {
        if (err) {
            console.error("เกิดข้อผิดพลาดในการดึงข้อมูล:", err);
            return res.status(500).send("Server Error");
        }
        
        if (results.length > 0) {
            const p = results[0];
            
            const monthsTH = [
                "", "มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน",
                "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"
            ];
            
            p.birthdate = `${parseInt(p.day)} ${monthsTH[parseInt(p.month)]} ${p.year}`;
            
            res.render('patient_profile', { p: p }); 
        } else {
            res.send("ไม่พบข้อมูลคนไข้คนนี้ในระบบ");
        }
    });
});

router.get('/order', (req, res) => res.render('Lab_order'));
router.get('/authen', (req, res) => res.render('Authen'));
router.get('/doctor', (req, res) => res.render('doctor_profile'));


module.exports = router;