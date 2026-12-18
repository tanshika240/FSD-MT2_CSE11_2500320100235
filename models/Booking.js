const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Customer",
    required: [true, "customerId is required"],
  },
  roomId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Room",
    required: [true, "roomId is required"],
  },
  checkInDate: { type: Date, required: [true, "checkInDate is required"] },
  checkOutDate: { type: Date, required: [true, "checkOutDate is required"] },
  numberOfGuests: {
    type: Number,
    required: [true, "numberOfGuests is required"],
    min: [1, "At least 1 guest required"],
  },
  totalAmount: { type: Number, required: true },
  bookingStatus: {
    type: String,
    enum: {
      values: ["Confirmed", "Cancelled"],
      message: "bookingStatus must be Confirmed or Cancelled",
    },
    default: "Confirmed",
  },
  bookingDate: { type: Date, default: Date.now },
});

module.exports =
  mongoose.models.Booking || mongoose.model("Booking", bookingSchema);
