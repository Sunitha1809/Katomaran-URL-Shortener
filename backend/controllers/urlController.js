const Url = require("../models/Url");

const generateCode = () => {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
};

const createShortUrl = async (req, res) => {
  try {
    const { originalUrl, expiryDate, customAlias } = req.body;
    try {
      new URL(originalUrl);
    } catch {
      return res.status(400).json({ message: "Invalid URL" });
    }

    let shortCode = customAlias || generateCode();

    if (customAlias) {
      const existing = await Url.findOne({ shortCode: customAlias });
      if (existing) return res.status(400).json({ message: "Custom alias already taken!" });
    }

    const newUrl = new Url({
      originalUrl,
      shortCode,
      user: req.user.id,
      expiryDate: expiryDate || null
    });

    await newUrl.save();
    res.status(201).json({
      message: "Short URL Created",
      shortUrl: `http://localhost:5000/r/${shortCode}`,
      shortCode
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getUserUrls = async (req, res) => {
  try {
    const urls = await Url.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(urls);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteUrl = async (req, res) => {
  try {
    const url = await Url.findById(req.params.id);
    if (!url) return res.status(404).json({ message: "URL not found" });
    if (url.user.toString() !== req.user.id)
      return res.status(401).json({ message: "Not authorized" });
    await url.deleteOne();
    res.json({ message: "URL deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAnalytics = async (req, res) => {
  try {
    const url = await Url.findById(req.params.id);
    if (!url) return res.status(404).json({ message: "URL not found" });
    if (url.user.toString() !== req.user.id)
      return res.status(401).json({ message: "Not authorized" });
    res.json({
      originalUrl: url.originalUrl,
      shortCode: url.shortCode,
      totalClicks: url.clicks,
      lastVisited: url.lastVisited,
      recentVisits: url.visits.slice(-10).reverse()
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const editUrl = async (req, res) => {
  try {
    const { originalUrl } = req.body;
    const url = await Url.findById(req.params.id);
    if (!url) return res.status(404).json({ message: "URL not found" });
    if (url.user.toString() !== req.user.id)
      return res.status(401).json({ message: "Not authorized" });
    url.originalUrl = originalUrl;
    await url.save();
    res.json({ message: "URL updated successfully", url });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createShortUrl,
  getUserUrls,
  deleteUrl,
  getAnalytics,
  editUrl
};