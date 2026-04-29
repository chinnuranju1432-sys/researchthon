const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  phone: String,
  role: String,
  location: {
    lat: Number,
    lng: Number,
  },
});

module.exports = mongoose.model("User", userSchema);