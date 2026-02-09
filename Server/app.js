const express = require('express');
const mysql = require('mysql2');
const path = require('path');
const app = express();
const userRouter = require('./Router/userRouter');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', 
    database: 'patient' 
});

app.set('views', path.join(__dirname, 'View')); 
app.set('view engine', 'ejs');

app.use(express.static(path.join(__dirname, '../App')));

app.use('/', userRouter);

app.listen(3000, () => console.log('Server is running on http://localhost:3000 ✨'));