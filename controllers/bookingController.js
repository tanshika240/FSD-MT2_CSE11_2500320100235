const mongoose = require("mongoose");
require("../models/Booking");
const Booking = mongoose.model("Booking");
const Room = mongoose.model("Room");
const Customer = mongoose.model("Customer");

const handleError = (res, err) => {
  if (err.name === "ValidationError")
    return res.status(400).json({
      message: Object.values(err.errors)
        .map((e) => e.message)
        .join(", "),
    });
  if (err.name === "CastError")
    return res.status(400).json({ message: "Invalid id" });
  res.status(500).json({ message: "Server error", error: err.message });
};

// POST /api/bookings
exports.createBooking = async (req, res) => {
  try {
    const { customerId, roomId, checkInDate, checkOutDate, numberOfGuests } =
      req.body;

    if (
      !customerId ||
      !roomId ||
      !checkInDate ||
      !checkOutDate ||
      !numberOfGuests
    )
      return res.status(400).json({
        message:
          "customerId, roomId, checkInDate, checkOutDate and numberOfGuests are required",
      });
    if (
      !mongoose.isValidObjectId(customerId) ||
      !mongoose.isValidObjectId(roomId)
    )
      return res.status(400).json({ message: "Invalid customerId or roomId" });

    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);
    if (isNaN(checkIn) || isNaN(checkOut))
      return res
        .status(400)
        .json({ message: "Invalid date format (use YYYY-MM-DD)" });
    if (checkOut <= checkIn)
      return res
        .status(400)
        .json({ message: "checkOutDate must be after checkInDate" });

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (checkIn < today)
      return res
        .status(400)
        .json({ message: "checkInDate cannot be in the past" });

    const customer = await Customer.findById(customerId);
    if (!customer)
      return res.status(404).json({ message: "Customer not found" });

    const room = await Room.findById(roomId);
    if (!room) return res.status(404).json({ message: "Room not found" });
    if (room.status !== "Available")
      return res.status(400).json({ message: "Room is under maintenance" });
    if (numberOfGuests > room.capacity)
      return res
        .status(400)
        .json({ message: `Room capacity is ${room.capacity} guests` });

    // double booking check: any confirmed booking overlapping these dates
    const overlap = await Booking.findOne({
      roomId,
      bookingStatus: "Confirmed",
      checkInDate: { $lt: checkOut },
      checkOutDate: { $gt: checkIn },
    });
    if (overlap)
      return res
        .status(409)
        .json({ message: "Room already booked for these dates" });

    const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
    const totalAmount = nights * room.pricePerNight;

    const booking = await Booking.create({
      customerId,
      roomId,
      checkInDate: checkIn,
      checkOutDate: checkOut,
      numberOfGuests,
      totalAmount,
    });
    res.status(201).json(booking);
  } catch (err) {
    handleError(res, err);
  }
};

// GET /api/bookings
exports.getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("customerId")
      .populate("roomId");
    res.status(200).json(bookings);
  } catch (err) {
    handleError(res, err);
  }
};

// GET /api/bookings/:id
exports.getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate("customerId")
      .populate("roomId");
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    res.status(200).json(booking);
  } catch (err) {
    handleError(res, err);
  }
};

// GET /api/bookings/customer/:customerId
exports.getBookingsByCustomer = async (req, res) => {
  try {
    const bookings = await Booking.find({
      customerId: req.params.customerId,
    }).populate("roomId");
    res.status(200).json(bookings);
  } catch (err) {
    handleError(res, err);
  }
};

// PUT /api/bookings/:id/cancel
exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    if (booking.bookingStatus === "Cancelled")
      return res.status(400).json({ message: "Booking already cancelled" });

    booking.bookingStatus = "Cancelled";
    await booking.save();
    res
      .status(200)
      .json({ message: "Booking cancelled successfully", booking });
  } catch (err) {
    handleError(res, err);
  }
};
