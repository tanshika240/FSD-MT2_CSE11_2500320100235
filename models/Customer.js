const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema({
  customerName: {
    type: String,
    required: [true, "customerName is required"],
    trim: true,
  },
  email: {
    type: String,
    required: [true, "email is required"],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, "Invalid email format"],
  },
  phone: {
    type: String,
    required: [true, "phone is required"],
    match: [/^\d{10}$/, "phone must be 10 digits"],
  },
  address: {
    type: String,
    required: [true, "address is required"],
    trim: true,
  },
  idProofType: {
    type: String,
    required: [true, "idProofType is required"],
    enum: {
      values: ["Aadhaar", "Passport", "Driving Licence"],
      message: "idProofType must be Aadhaar, Passport or Driving Licence",
    },
  },
  createdAt: { type: Date, default: Date.now },
});

module.exports =
  mongoose.models.Customer || mongoose.model("Customer", customerSchema);
