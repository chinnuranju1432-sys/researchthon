const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema({
  category: String,
  description: String,
  location: {
    lat: Number,
    lng: Number
  },
  status: {
    type: String,
    default: "pending"
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
});

module.exports = mongoose.model("Request", requestSchema);