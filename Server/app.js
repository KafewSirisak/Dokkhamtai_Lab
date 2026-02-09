const express = require('express');
const path = require('path');
const app = express();

const userRouter = require('./Router/userRouter');

// view engine
app.set('views', path.join(__dirname, 'View'));
app.set('view engine', 'ejs');

// ⭐ body parser (ขาดไม่ได้)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ⭐ static files → ชี้ไปที่ App
app.use(express.static(path.join(__dirname, '../App')));

// router
app.use('/', userRouter);

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
