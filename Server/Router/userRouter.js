const express = require('express');
const mysql = require('mysql2');
const path = require('path');
const bodyParser = require('body-parser');
const pool = require('../lib/mysqlpool')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const cookie = require('cookie-parser')
const router = express.Router();

router.use(cookie());

router.use(bodyParser.urlencoded({ extended: true }));
router.use(bodyParser.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', 
    database: 'patient' 
});

router.get('/login', (req, res) => {
    const msg = req.query.msg
    const username = req.cookies.username;
    if (username)
        res.redirect('member')
    else
        res.render('member/login', {registerStatus: msg})
});

router.get('/main', (req, res) => {
    const query = 'SELECT * FROM patient';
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