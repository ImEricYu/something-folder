const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const session = require('express-session');
const path = require('path');

const User = require('./models/User');
const requireLogin = require('./middleware/requireLogin');

const app = express();

// ================= MIDDLEWARE =================
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(
  session({
    secret: 'mysecretkey',
    resave: false,
    saveUninitialized: false
  })
);

// ================= VIEW ENGINE =================
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ================= DATABASE =================
mongoose
  .connect('mongodb://127.0.0.1:27017/auth_demo')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));

// ================= ROUTES =================

// SHOW REGISTER FORM
app.get('/register', (req, res) => {
  res.render('register');
});

// REGISTER USER
/* 2. Write a POST route for registration that: (5)
 • reads username & password 
 • hashes the password using bcrypt 
 • saves the user to the database 
 */

app.post('/register', async (req, res) => {
  try {
    //reads username & password
    const { username, password } = req.body;

    //hashes the password using bcrypt
    const hashedPassword = await bcrypt.hash(password, 10);

    //saves the user to the database 
    const user = new User({
      username,
      password: hashedPassword
    });

    await user.save();
    res.redirect('/login');
  } catch (err) {
    res.send('Registration failed');
  }
});

// SHOW LOGIN FORM
app.get('/login', (req, res) => {
  res.render('login');
});

// LOGIN USER
/* 3. Write a POST route for login that: (5) 
• checks if username exists 
• compares passwords using bcrypt 
• saves user ID to session
 */
app.post('/login', async (req, res) => {
  const { username, password } = req.body;

// • checks if username exists
  const user = await User.findOne({ username });
  if (!user) return res.send('User not found');

// • compares passwords using bcrypt
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.send('Incorrect password');

//   • saves user ID to session
  req.session.userId = user._id;
  res.redirect('/dashboard');
});

// DASHBOARD (PROTECTED)
app.get('/dashboard', requireLogin, (req, res) => {
  res.render('dashboard');
});

// LOGOUT
// 5. Write a GET route /logout that ends the session and redirects to /login. (5)
app.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/login');
  });
});

// ================= SERVER =================
app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
