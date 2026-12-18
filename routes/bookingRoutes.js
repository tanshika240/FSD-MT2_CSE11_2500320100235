const express = require("express");
const router = express.Router();
const c = require("../controllers/bookingController");

router.post("/", c.createBooking);
router.get("/", c.getBookings);
router.get("/customer/:customerId", c.getBookingsByCustomer);
router.get("/:id", c.getBookingById);
router.put("/:id/cancel", c.cancelBooking);

module.exports = router;
