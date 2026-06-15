require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const urlRoutes = require("./routes/urlRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.post("/test-signup", async (req, res) => {
  try {
    const bcrypt = require("bcryptjs");
    const jwt = require("jsonwebtoken");
    const User = require("./models/User");
    const { name, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword });
    const token = jwt.sign({ id: user._id }, "mysecretkey123", { expiresIn: "7d" });
    res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (error) {
    console.log("ERROR:", error);
    res.status(500).json({ message: error.message });
  }
});

app.use("/api/auth", authRoutes);
app.use("/api/url", urlRoutes);

app.get("/r/:code", async (req, res) => {
  const Url = require("./models/Url");
  try {
    const url = await Url.findOne({ shortCode: req.params.code });
    if (!url) return res.status(404).json({ message: "URL not found" });
    if (url.expiryDate && new Date() > url.expiryDate) return res.status(410).json({ message: "URL has expired" });
    url.clicks += 1;
    url.lastVisited = new Date();
    url.visits.push({ visitedAt: new Date() });
    await url.save();
    res.redirect(url.originalUrl);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.get("/", (req, res) => {
  res.send("Server is running successfully!");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});