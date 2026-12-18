require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/rooms", require("./routes/roomRoutes"));
app.use("/api/customers", require("./routes/customerRoutes"));
app.use("/api/bookings", require("./routes/bookingRoutes"));

app.use((req, res) => res.status(404).json({ message: "Route not found" }));

connectDB().then(() => {
  app.listen(process.env.PORT || 3000, () =>
    console.log("Server running on port " + (process.env.PORT || 3000)),
  );
});

