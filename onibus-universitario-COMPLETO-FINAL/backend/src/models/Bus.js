const mongoose = require("mongoose");

module.exports = mongoose.model("Bus", new mongoose.Schema({
 name: String,
 route: String,
 departureTime: String,
 arrivalTime: String,
 availableSeats: Number,
 status: { type: String, default: "AVAILABLE" }
}));
