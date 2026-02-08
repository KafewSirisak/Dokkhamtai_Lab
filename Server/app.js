const express = require('express');
const mysql = require('mysql2');
const path = require('path');
const app = express();

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', 
    database: 'patient' 
});

app.set('views', path.join(__dirname, 'View')); 
app.set('view engine', 'ejs');

app.use(express.static(path.join(__dirname, '../App')));

app.get('/', (req, res) => {
    const sql = "SELECT * FROM patient";
    db.query(sql, (err, results) => {
        if (err) throw err;

        res.render('main', { patients: results }); 
    });
});



app.listen(3000, () => console.log('Server is running on http://localhost:3000 ✨'));