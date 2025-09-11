const mongoose = require("mongoose");

const meetingSchema = new mongoose.Schema({
  requesterName:  {
    type: String,
    required: true,
  },
  requesterEmail:  {
    type: String,
    required: true,
  },
  phone:  {
    type: String,
    required: true,
  },
  date:  {
    type: String,
    required: true,
  },
  time:  {
    type: String,
    required: true,
  },
  agenda:  {
    type: String,
    required: true,
  },
  slotId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Slot",
    required: true,
  },
  status: {
    type: String,
    enum: ["pending", "accepted", "rejected"],
    default: "pending",
  },
  meetingLink: {
    type: String,
    default: null,  
  },
});

const Meeting = mongoose.model("Meeting", meetingSchema);

module.exports = Meeting;
