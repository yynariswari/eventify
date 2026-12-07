const express = require("express");
const router = express.Router();
const {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
} = require("../controllers/eventController");

const authMiddleware = require("../middleware/authMiddleware");

// Public
router.get("/", getEvents);
router.get("/:id", getEventById);

// Admin only
router.post("/", authMiddleware(["admin"]), createEvent);
router.put("/:id", authMiddleware(["admin"]), updateEvent);
router.delete("/:id", authMiddleware(["admin"]), deleteEvent);

module.exports = router;
