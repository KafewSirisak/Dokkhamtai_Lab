const express = require('express');
const path = require('path');
const app = express();

const userRouter = require('./Router/userRouter');

app.set('views', path.join(__dirname, 'View'));
app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, '../App')));

app.use('/', userRouter);

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
