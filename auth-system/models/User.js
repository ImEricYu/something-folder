const mongoose = require('mongoose');

/* 1. Write a Mongoose User schema with: (5) 
• username 
• password 
• both required 
*/

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true
  },
  password: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model('User', userSchema);
