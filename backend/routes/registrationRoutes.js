const express = require("express");
const router = express.Router();
const {
  registerEvent,
  getMyRegistrations,
  cancelRegistration,
  getEventRegistrations,
} = require("../controllers/registrationController");

const authMiddleware = require("../middleware/authMiddleware");

// Customer
router.post("/", authMiddleware(["customer"]), registerEvent);
router.get("/me", authMiddleware(["customer"]), getMyRegistrations);
router.put("/:id/cancel", authMiddleware(["customer"]), cancelRegistration);

// Admin lihat peserta event
router.get("/event/:eventId", authMiddleware(["admin"]), getEventRegistrations);

module.exports = router;
