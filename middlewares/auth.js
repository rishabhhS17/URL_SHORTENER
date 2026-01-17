// middlewares/auth.js
const { getUser } = require("../service/auth");

async function restrictToLoggedinUserOnly(req, res, next) {
  const sessionId = req.cookies?.uid;    
  if (!sessionId) {
    return res.redirect("/login");
  }
  const user = getUser(sessionId);
  if (!user) {
    return res.redirect("/login");
  }
  req.user = user;  // Attach user to request
  next();  // CRITICAL: Call next() to continue
}
async function checkAuth(req, res, next) {
      const sessionId = req.cookies?.uid;    
  
  const user = getUser(sessionId);
  
  req.user = user;  // Attach user to request
  next();  
}
module.exports = {
  restrictToLoggedinUserOnly,checkAuth
};