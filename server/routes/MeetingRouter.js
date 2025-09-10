const express = require("express");
const router = express.Router();
const { updateMeetingStatus,registerMeeting, getAllRequest} = require("../controllers/meetingController");
const authMiddleware = require("../middleware/authmiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

router.route("/requests").get(authMiddleware, adminMiddleware, getAllRequest);
router.route("/registerMeeting").post(registerMeeting);
router.route("/:id/decision").patch(authMiddleware, adminMiddleware, updateMeetingStatus);


module.exports = router;