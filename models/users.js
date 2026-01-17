// models/users.js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },  // Changed from 'username'
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }  // Changed from 'passwordHash'
  },
  { timestamps: true }
);

const User = mongoose.model("user", userSchema);
module.exports = User;