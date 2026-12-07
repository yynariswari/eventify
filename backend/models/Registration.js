const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema({
  event_id: { type: mongoose.Schema.Types.ObjectId, ref: "Event" },
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  registered_at: { type: Date, default: Date.now },
  status: {
    type: String,
    enum: ["registered", "canceled"],
    default: "registered",
  },
});

module.exports = mongoose.model("Registration", registrationSchema);
