// controllers/user.js
const User = require("../models/users");
const { v4: uuidv4 } = require('uuid');
const { setUser } = require("../service/auth");

async function handleUserSignUp(req, res) {
  try {
    const { name, email, password } = req.body;
    
    await User.create({
      name,
      email,
      password,
    });
    
    return res.redirect("/");
  } catch (error) {
    console.error("Signup error:", error);
    return res.status(500).send("Registration failed");
  }
}

async function handleUserLogin(req, res) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email, password });
    
    if (!user) {
      return res.render("login", {
        error: "Invalid Credentials"
      });
    }
    
    const sessionId = uuidv4();
    setUser(sessionId, user);
    res.cookie("uid", sessionId);
    return res.redirect("/");
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).send("Login failed");
  }
}

module.exports = {
  handleUserSignUp,
  handleUserLogin
};