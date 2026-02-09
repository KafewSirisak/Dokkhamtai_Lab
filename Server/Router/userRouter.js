const express = require('express');

const path = require('path');
const router = express.Router();

const bodyParser = require('body-parser');
const pool = require('../lib/lib')

router.use(bodyParser.urlencoded({ extended: true }));

router.post('/login', (req, res) => {
  const { username, password } = req.body;

  const sql = `
    SELECT * FROM user_account WHERE username = ? AND password = ? AND role = "Department Head"`;

  pool.query(sql, [username, password], (err, results) =>{
        if (err){
            console.log(err)
            res.render('login', {patient: results, msg: 'ระบบขัดข้อง กรุณาติดต่อผู้ดูแล'})
        }else{
            if (results.length == 0)
                res.render('login', {msg: 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง'})
            else{
                res.render('main', {patient: results})
            }
        }
    })
});

router.get('/', (req, res) => {
  res.redirect('/login');
});

router.get('/login', (req, res) => {
  res.render('login', {
    registerStatus: req.query.msg || null
  });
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

router.get('/report', (req, res) => res.render('Report'));
router.get('/order', (req, res) => res.render('Lab_order'));
router.get('/authen', (req, res) => res.render('Authen'));
router.get('/doctor', (req, res) => res.render('doctor_profile'));
router.get('/patient', (req, res) => res.render('patient_profile'));

module.exports = router;