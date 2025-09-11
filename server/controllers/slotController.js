const Slot = require("../model/slot-model");


const generateSlots = async (req, res) => {
  try {
    const { date, startTime, endTime, interval } = req.body;

    if (!date || !startTime || !endTime || !interval) {
      return res.status(400).json({ message: "Date, startTime, endTime, and interval are required" });
    }

    // Convert time to minutes for looping
    const toMinutes = (timeStr) => {
      const [hour, minutePart] = timeStr.split(":");
      const minute = parseInt(minutePart.slice(0, 2));
      const ampm = minutePart.slice(2).toUpperCase();

      let h = parseInt(hour);
      if (ampm === "PM" && h !== 12) h += 12;
      if (ampm === "AM" && h === 12) h = 0;
      return h * 60 + minute;
    };

    const formatTime = (mins) => {
      let h = Math.floor(mins / 60);
      let m = mins % 60;
      const ampm = h >= 12 ? "PM" : "AM";
      h = h % 12 || 12;
      return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")} ${ampm}`;
    };

    const startMins = toMinutes(startTime);
    const endMins = toMinutes(endTime);
    if (endMins <= startMins) {
      return res.status(400).json({ message: "End time must be after start time" });
    }

    const slots = [];
    for (let t = startMins; t < endMins; t += interval) {
      slots.push({ date, time: formatTime(t), isBooked: false });
    }

    const createdSlots = await Slot.insertMany(slots);
    return res.status(201).json({ message: "Slots generated successfully", slots: createdSlots });
  } catch (error) {
    console.error("Error generating slots:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const getAvailableSlots = async (req, res) => {
  try {
    const { date } = req.query; // pass ?date=YYYY-MM-DD from frontend
    const query = { isBooked: false };
    if (date) query.date = date;

    const available = await Slot.find(query);
    // const available = await Slot.find({ isBooked: false });
    return res.status(200).json(available);
  } catch (error) {
    console.error("Error fetching slots:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const bookSlot = async (slotId) => {
  await Slot.findByIdAndUpdate(slotId, { isBooked: true });
};

const unbookSlot = async (slotId) => {
  await Slot.findByIdAndUpdate(slotId, { isBooked: false });
};


module.exports = { generateSlots, getAvailableSlots, bookSlot, unbookSlot };
