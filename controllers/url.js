// controllers/url.js
const shortid = require("shortid");
const URLModel = require("../models/url");

async function handleGenerateNewShortUrl(req, res) {
  if (!req.body.url) {
    return res.status(400).json({ error: "URL is required" });
  }
  try {
    let submittedUrl = String(req.body.url).trim();
    const hasScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(submittedUrl);
    if (!hasScheme) {
      submittedUrl = `https://${submittedUrl}`;
    }
    // Validate final URL form
    new URL(submittedUrl);
    req.body.url = submittedUrl;
  } catch (err) {
    return res.status(400).json({ error: "Invalid URL format" });
  }

  const shortID = shortid.generate();

  try {
    await URLModel.create({
      shortId: shortID,
      redirectUrl: req.body.url,
      visitHistory: [],
      createdBy: req.user._id,
    });

    // Fetch only the current user's URLs to keep lists private
    const allUrls = await URLModel.find({ createdBy: req.user._id })
      .sort({ createdAt: -1 })
      .limit(10);
    
    return res.render("home", {
      id: shortID, 
      allUrls: allUrls
    });
  } catch (err) {
    console.error("Database error:", err);
    return res.status(500).json({ error: "Database error" });
  }
}

async function handlegetAnalytics(req, res) {
  const shortId = req.params.shortId;
  
  try {
    const result = await URLModel.findOne({ shortId });
    
    if (!result) {
      return res.status(404).json({ error: "Short URL not found" });
    }
    
    return res.json({
      totalClicks: result.visitHistory.length,
      analytics: result.visitHistory
    });
  } catch (err) {
    console.error("Analytics error:", err);
    return res.status(500).json({ error: "Server error" });
  }
}

module.exports = { handleGenerateNewShortUrl, handlegetAnalytics };