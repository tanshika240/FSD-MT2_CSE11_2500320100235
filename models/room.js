const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema({
  roomNumber: {
    type: Number,
    required: [true, "roomNumber is required"],
    unique: true,
  },
  roomType: {
    type: String,
    required: [true, "roomType is required"],
    enum: {
      values: ["Single", "Double", "Deluxe"],
      message: "roomType must be Single, Double or Deluxe",
    },
  },
  pricePerNight: {
    type: Number,
    required: [true, "pricePerNight is required"],
    min: [1, "Price must be greater than 0"],
  },
  capacity: {
    type: Number,
    required: [true, "capacity is required"],
    min: [1, "Capacity must be at least 1"],
  },
  amenities: { type: [String], default: [] },
  status: {
    type: String,
    enum: {
      values: ["Available", "Maintenance"],
      message: "status must be Available or Maintenance",
    },
    default: "Available",
  },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.models.Room || mongoose.model("Room", roomSchema);
