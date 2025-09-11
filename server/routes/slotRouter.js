const express = require("express");
const router = express.Router();
const { generateSlots, getAvailableSlots } = require("../controllers/slotController");
const authMiddleware = require("../middleware/authmiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

router.route("/generate").post(authMiddleware, adminMiddleware, generateSlots);
router.route("/available").get(getAvailableSlots);

module.exports = router;
