const mongoose = require("mongoose");
const Userschema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, default: "employee" },
  },
  { timestamps: true },
);

module.exports = mongoose.model("User", Userschema);
