const express = require("express");
const router = express.Router();
const {
  createShortUrl,
  getUserUrls,
  deleteUrl,
  getAnalytics,
  editUrl
} = require("../controllers/urlController");
const protect = require("../middleware/authMiddleware");

router.post("/shorten", protect, createShortUrl);
router.get("/my-urls", protect, getUserUrls);
router.delete("/:id", protect, deleteUrl);
router.get("/analytics/:id", protect, getAnalytics);
router.put("/:id", protect, editUrl);

module.exports = router;