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

router.get('/order', (req, res) => {
    const sql = `
        SELECT staff.staff_id,staff.staff_name,staff.staff_lastname FROM staff 
        inner join user_account ON staff.staff_id = user_account.staff_id
        WHERE user_account.role = 'Department Head';
    `;

    pool.query(sql, (err, doctors) => {
        if (err) throw err;
        res.render('Lab_order', { doctors });
    });
});

router.get('/report', (req, res) => res.render('Report'));
router.get('/order', (req, res) => res.render('Lab_order'));
router.get('/authen', (req, res) => res.render('Authen'));
router.get('/doctor', (req, res) => res.render('doctor_profile'));

router.get('/patient/:hn', (req, res) => {
    const hn = req.params.hn;
    
    const query = "SELECT * FROM patient WHERE hn = ?";
    
    pool.query(query, [hn], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).send("Server Error");
        }
        
        if (results.length > 0) {
            res.render('patient_profile', { p: results[0] }); 
        } else {
            res.send("ไม่พบข้อมูลคนไข้คนนี้จ้ะ");
        }
    });
});

module.exports = router;