// npm install express ejs express-session bcrypt mongoose
// npm install morgan
//npm init -y

/* http://localhost:3000/auth/register → Register user

http://localhost:3000/auth/login → Login user

http://localhost:3000/students → View student list (requires login)

http://localhost:3000/auth/logout → Logout user

Try /students without login → redirected to /login (middleware works) */

/* Action	URL	Expected Output
Register	/auth/register	Redirect to login, user saved
Login	/auth/login	Redirect to /students, session created
View all students	/students	Student table displayed
View single student	/students/:id	Student details
Add student	/students/add/new	New student added, log updated
Logout	/auth/logout	Session destroyed, redirect to login
Protected route without login	/students	Redirect to login */


const express = require("express");
const app = express();
const path = require("path");
const morgan = require("morgan");
const mongoose = require("mongoose");
const session = require("express-session");

const studentRoute = require("./routes/studentRoutes");
const authRoute = require("./routes/authRoutes");
const requireLogin = require("./middleware/requireLogin");

// ================= MIDDLEWARE =================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use(morgan("dev"));
app.set("view engine", "ejs");

// ================= DATABASE =================
/* mongoose.connect("mongodb://127.0.0.1:27017/expressLab", {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));
 */

  mongoose.connect("mongodb://127.0.0.1:27017/expressLab")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

// ================= SESSION =================
app.use(session({
  secret: "mysecretkey",
  resave: false,
  saveUninitialized: false
}));

// ================= ROUTES =================
app.get("/", (req, res) => res.render("home"));

app.use("/auth", authRoute);
app.use("/students", requireLogin, studentRoute);

// 404
app.use((req, res) => res.render("404"));

// ================= SERVER =================
app.listen(3000, () => console.log("running at http://localhost:3000"));
