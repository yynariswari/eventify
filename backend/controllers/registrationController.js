const Registration = require("../models/Registration");
const Event = require("../models/Event");

// ✅ Customer daftar event
exports.registerEvent = async (req, res) => {
  try {
    const { event_id } = req.body;

    // cek event ada atau tidak
    const event = await Event.findById(event_id);
    if (!event) return res.status(404).json({ message: "Event not found" });

    // cek apakah user sudah daftar
    const existing = await Registration.findOne({
      event_id,
      user_id: req.user.id,
    });
    if (existing)
      return res
        .status(400)
        .json({ message: "Already registered for this event" });

    const newReg = new Registration({
      event_id,
      user_id: req.user.id,
    });

    await newReg.save();
    res
      .status(201)
      .json({ message: "Registered successfully", registration: newReg });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ✅ Customer lihat event yang dia ikuti
exports.getMyRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find({
      user_id: req.user.id,
    }).populate("event_id", "title date location status");

    res.json(registrations);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ✅ Customer batalin event
exports.cancelRegistration = async (req, res) => {
  try {
    const reg = await Registration.findOne({
      _id: req.params.id,
      user_id: req.user.id,
    });
    if (!reg)
      return res.status(404).json({ message: "Registration not found" });

    reg.status = "canceled";
    await reg.save();

    res.json({ message: "Registration canceled", registration: reg });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ✅ Admin lihat peserta suatu event
exports.getEventRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find({
      event_id: req.params.eventId,
    }).populate("user_id", "name email");

    res.json(registrations);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
