const User = require("../models/userModel");
const bcrypt = require("bcrypt");

// Show register form
module.exports.showRegister = (req, res) => res.render("register");

// POST /register
module.exports.register = async (req, res) => {
  const { username, password } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ username, password: hashedPassword });
    await user.save();
    res.redirect("/auth/login");
  } catch (err) {
    res.send("Registration failed: " + err.message);
  }
};

// Show login form
module.exports.showLogin = (req, res) => res.render("login");

// POST /login
module.exports.login = async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user) return res.send("User not found");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.send("Incorrect password");

  req.session.userId = user._id;
  res.redirect("/students");
};

// GET /logout
module.exports.logout = (req, res) => {
  req.session.destroy(() => {
    res.redirect("/auth/login");
  });
};
