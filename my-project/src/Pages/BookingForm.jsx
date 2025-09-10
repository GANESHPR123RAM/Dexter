import { useState } from "react";
import { useAuth } from '../auth/auth';

const BookingForm = () => {
  const [formData, setFormData] = useState({
    requesterName: "",
    requesterEmail: "",
    phone: "",
    date: "",
    time: "",
    agenda: "",
  });

  const [message, setMessage] = useState("");
  const { user } = useAuth();

  // Example weekly slots
  const availableSlots = [
    "09:00 AM", "10:00 AM", "11:00 AM",
    "12:00 PM", "01:00 PM", "02:00 PM",
    "03:00 PM", "04:00 PM", "05:00 PM",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSlotSelect = (slot) => {
    setFormData({
      ...formData,
      time: slot,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await fetch("http://localhost:3000/api/meetings/registerMeeting", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setMessage("✅ Meeting booked successfully! Awaiting approval.");
        setFormData({
          requesterName: "",
          requesterEmail: "",
          phone: "",
          date: "",
          time: "",
          agenda: "",
        });
      } else {
        const errorData = await res.json();
        setMessage(`❌ ${errorData.message || "Failed to book meeting"}`);
      }
    } catch (error) {
      console.error(error);
      setMessage("❌ Failed to book meeting. Try again.");
    }
  };

  return (
    <div className="flex justify-center items-center py-10 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-lg p-8 w-full max-w-lg"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">
          Book a Meeting
        </h2>

        {/* Name */}
        <input
          type="text"
          name="requesterName"
          value={formData.requesterName}
          onChange={handleChange}
          placeholder={user.username || "Your Name"}
          className="w-full px-4 py-2 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />

        {/* Email */}
        <input
          type="email"
          name="requesterEmail"
          value={formData.requesterEmail}
          onChange={handleChange}
          placeholder={user.email || "Your Email"}
          className="w-full px-4 py-2 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />

        {/* Phone */}
        <input
          type="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder={user.phone || "Your phone number"}
          className="w-full px-4 py-2 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />

        {/* Date */}
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className="w-full px-4 py-2 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />

        {/* Slot Picker */}
        <h3 className="text-lg font-semibold mb-2">Select a Time Slot</h3>
        <div className="grid grid-cols-3 gap-2 mb-6">
          {availableSlots.map((slot) => (
            <button
              type="button"
              key={slot}
              onClick={() => handleSlotSelect(slot)}
              className={`px-4 py-2 rounded-lg border 
                ${formData.time === slot
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 hover:bg-blue-100"}`}
            >
              {slot}
            </button>
          ))}
        </div>

        {/* Agenda */}
        <textarea
          name="agenda"
          value={formData.agenda}
          onChange={handleChange}
          placeholder="Meeting Agenda"
          className="w-full px-4 py-2 mb-6 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows="3"
          required
        ></textarea>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Submit Request
        </button>

        {message && (
          <p className="mt-4 text-center text-sm text-gray-700">{message}</p>
        )}
      </form>
    </div>
  );
};

export default BookingForm;
