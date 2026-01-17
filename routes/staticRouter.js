// routes/staticRouter.js
const express = require("express");
const URLModel = require("../models/url");
const router = express.Router();
router.get("/", async (req, res) => { 
  if(!req.user)
    return res.redirect("/login");
  const allUrls = await URLModel.find({ createdBy: req.user._id }).sort({ createdAt: -1 }).limit(10);
  return res.render("home", {
    allUrls: allUrls,
  });
});
// router.get("/", async (req, res) => { 
//   try {
//     const allUrls = await URLModel.find({}).sort({ createdAt: -1 }).limit(10);
//     return res.render("home", {
//       allUrls: allUrls,
//     });
//   } catch (err) {
//     console.error("Error fetching URLs:", err);
//     return res.render("home", {
//       allUrls: [],
//     });
//   }
// });
router.get("/signup", (req, res) => {
  res.render("signup");
});
router.get("/login", (req, res) => {
  res.render("login",{error:null});
}); 
module.exports = router; 