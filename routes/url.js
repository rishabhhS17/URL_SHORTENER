// routes/url.js
const express = require("express");
const { handleGenerateNewShortUrl, handlegetAnalytics } = require("../controllers/url");
const router = express.Router();

router.post("/", handleGenerateNewShortUrl);
router.get("/analytics/:shortId", handlegetAnalytics); // Fixed: Added /:shortId parameter

module.exports = router;
