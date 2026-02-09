const express = require('express');
const mysql = require('mysql2');
const path = require('path');
const router = express.Router();

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', 
    database: 'patient' 
});

router.get('/', (req, res) => {
    res.render('login');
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

    db.query(query, (err, results) => {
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