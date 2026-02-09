const mysql = require('mysql2');
require('dotenv').config();

// Create a MySQL connection pool
const pool = mysql.createPool({
    user: process.env.user,
    host: process.env.host,
    database: process.env.dbname,
    password: process.env.pass,
    port: 3306,
});

module.exports = pool