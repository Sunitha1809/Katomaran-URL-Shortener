const mongoose = require("mongoose");

const visitSchema = new mongoose.Schema({
  visitedAt: {
    type: Date,
    default: Date.now
  }
});

const urlSchema = new mongoose.Schema({
  originalUrl: {
    type: String,
    required: true
  },
  shortCode: {
    type: String,
    required: true,
    unique: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  clicks: {
    type: Number,
    default: 0
  },
  lastVisited: {
    type: Date,
    default: null
  },
  visits: [visitSchema],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Url", urlSchema);