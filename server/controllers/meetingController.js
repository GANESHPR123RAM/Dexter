const Meeting = require('../model/meeting-model');
const accountSid = process.env.TWILIO_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = require('twilio')(accountSid, authToken);


const getAllRequest = async (req, res, next) => {
  try {
    const meetings = await Meeting.find();
    // console.log(meetings);
    if (!meetings || meetings.length === 0) {
      return res.status(404).json({ message: "No Meetings Found" });
    }
    return res.status(200).json(meetings);
  } catch (error) {
    next(error);   
  }
};

const sendWhatsAppNotification = async (meeting) => {
  try {
    const message = await client.messages.create({
      body: meeting.status === "accepted" ? `Your meeting request has been accepted. Details: Date - ${meeting.date}, Time - ${meeting.time}, Agenda - ${meeting.agenda}` : `Your meeting request has been rejected. Please contact support for more details.`,
      from: 'whatsapp:+14155238886',
      to: 'whatsapp:+916376481302'
    });
    // console.log("WhatsApp message sent:", message.sid);
  } catch (error) {
    console.error("Error sending WhatsApp message:", error);
  }
};


const registerMeeting = async (req, res, next) => {
  try {
    const { requesterName, requesterEmail, phone, date, time, agenda } = req.body;


    if (!requesterName || !requesterEmail || !phone || !date || !time || !agenda) {
      return res.status(400).json({ message: "All fields are required" });
    }


    const newMeeting = await Meeting.create({
      requesterName,
      requesterEmail,
      phone,
      date,
      time,
      agenda,
      status: "pending"
    });


    res.status(201).json({
      message: "Meeting request submitted successfully. Awaiting approval.",
      meeting: newMeeting,
    });
  } catch (error) {
    console.error("Error registering meeting:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};


const updateMeetingStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { decision } = req.body;

    if (!["accepted", "rejected"].includes(decision)) {
      return res.status(400).json({ message: "Decision must be 'accepted' or 'rejected'" });
    }

    const meeting = await Meeting.findByIdAndUpdate(
      id,
      { status: decision },
      { new: true }
    );

    if (!meeting) {
      return res.status(404).json({ message: "Meeting not found" });
    }

    // Send WhatsApp notification safely

    await sendWhatsAppNotification(meeting);


    return res.status(200).json({
      message: `Meeting ${decision}`,
      meeting,
    });
  } catch (error) {
    console.error("Error in updateMeetingStatus:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};



module.exports = { updateMeetingStatus, registerMeeting, getAllRequest };
