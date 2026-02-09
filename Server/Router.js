const express = require('express');
const router = express.Router();

router.get('/Authen', (req, res) => res.render('Authen'));
router.get('/doctor_profile', (req, res) => res.render('doctor_profile'));
router.get('/Lab_order', (req, res) => res.render('Lab_order'));
router.get('/login', (req, res) => res.render('login'));
router.get('/main', (req, res) => res.render('main'));
router.get('/patient_profile', (req, res) => res.render('patient_profile'));
router.get('/Report', (req, res) => res.render('Report'));

module.exports = router;