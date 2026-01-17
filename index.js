// server.js
const express = require("express");
const urlRoutes = require("./routes/url");
const { connectDB } = require("./connect");
const cookieParser = require("cookie-parser");
const URLModel = require("./models/url");
const path = require("path");
const app = express();
const PORT = 3000;
const staticRoute = require("./routes/staticRouter");
const userRoutes = require("./routes/user");
const {restrictToLoggedinUserOnly,checkAuth}=require("./middlewares/auth");
// Connect to MongoDB
connectDB("mongodb://127.0.0.1:27017/URL_SHORTENER")
  .then(() => console.log("Connected to DB"))
  .catch((err) => console.error("Error connecting to DB", err));

// CRITICAL: Middleware must come BEFORE routes
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
// View engine setup
app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));
// Routes
app.use("/",checkAuth, staticRoute);
app.use("/url", restrictToLoggedinUserOnly , urlRoutes); 
app.use("/user", userRoutes);
// Redirect route - handles /:shortId
app.get("/:shortId", async (req, res) => {
  const shortId = req.params.shortId;
  
  try {
    const entry = await URLModel.findOneAndUpdate(
      { shortId }, 
      {
        $push: { visitHistory: { timestamp: Date.now() } }
      },
      { new: true }
    );
     
    if (!entry) 
      {
      return res.status(404).send("Short URL not found");
    }
    
    res.redirect(entry.redirectUrl);
  } catch (err) {
    console.error("Redirect error:", err);
    res.status(500).send("Server error");
  }
});

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));