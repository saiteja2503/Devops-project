const mongoose = require("mongoose");

const PaperSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },

  abstract: {
    type: String,
    required: true,
  },

  keywords: {
    type: String,
  },

  category: {
    type: String,
  },

  year: {
    type: Number,
  },

  pdf: {
    type: String,
  },

  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Paper", PaperSchema);