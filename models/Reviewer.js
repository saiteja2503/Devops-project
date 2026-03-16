const mongoose = require("mongoose");

const ReviewerSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true
  },

  expertise: {
    type: String
  },

  publications: {
    type: Number,
    default: 0
  },

  experience: {
    type: Number,
    default: 0
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model("Reviewer", ReviewerSchema);