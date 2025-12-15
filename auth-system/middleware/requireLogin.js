
/*  http://localhost:3000/register

 http://localhost:3000/login

 http://localhost:3000/dashboard 
 
 npm init -y
npm install express mongoose bcrypt express-session
npm install ejs

*/


// 4. Write middleware named requireLogin that blocks pages if user is not logged in. (5)
module.exports = function requireLogin(req, res, next) {
  if (!req.session.userId) {
    return res.redirect('/login');
  }
  next();
};
