import { useState, useEffect } from "react";
import { useAuth } from '../auth/auth';

const BookingForm = () => {
  const [formData, setFormData] = useState({
    requesterName: "",
    requesterEmail: "",
    phone: "",
    date: "",
    time: "",
    agenda: "",
    slotId: "",
  });

  const [groupedSlots, setGroupedSlots] = useState({});
  const [message, setMessage] = useState("");
  const { user } = useAuth();

  useEffect(() => {
    fetchAvailableSlots();
  }, []);

  const fetchAvailableSlots = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/slots/available");
      if (res.ok) {
        const data = await res.json();

       
        const grouped = data.reduce((acc, slot) => {
          if (!acc[slot.date]) acc[slot.date] = [];
          acc[slot.date].push(slot);
          return acc;
        }, {});

       
        for (const date in grouped) {
          grouped[date].sort((a, b) => a.time.localeCompare(b.time));
        }

        setGroupedSlots(grouped);
      }
    } catch (error) {
      console.error("Failed to fetch slots:", error);
    }
  };

  const handleSlotSelect = (slot) => {
    setFormData({
      ...formData,
      time: slot.time,
      date: slot.date,
      slotId: slot._id,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await fetch("http://localhost:3000/api/meetings/registerMeeting", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setMessage("Meeting booked successfully! Awaiting approval.");
        setFormData({
          requesterName: "",
          requesterEmail: "",
          phone: "",
          date: "",
          time: "",
          agenda: "",
          slotId: "",
        });
        fetchAvailableSlots();
      } else {
        const errorData = await res.json();
        setMessage(` ${errorData.message || "Failed to book meeting"}`);
      }
    } catch (error) {
      console.error(error);
      setMessage(" Failed to book meeting. Try again.");
    }
  };

  return (
    <div className="flex justify-center items-center py-10 px-4">
      <form onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-lg p-8 w-full max-w-lg">
        <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">
          Book a Meeting
        </h2>

        <input type="text"
          name="requesterName"
          value={formData.requesterName}
          onChange={(e) => setFormData({ ...formData, requesterName: e.target.value })}
          placeholder={user.username || "Your Name"}
          className="w-full px-4 py-2 mb-4 border rounded-lg"
          required />

        <input type="email"
          name="requesterEmail"
          value={formData.requesterEmail}
          onChange={(e) => setFormData({ ...formData, requesterEmail: e.target.value })}
          placeholder={user.email || "Your Email"}
          className="w-full px-4 py-2 mb-4 border rounded-lg"
          required />

        <input type="phone"
          name="phone"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          placeholder={user.phone || "Your Phone"}
          className="w-full px-4 py-2 mb-4 border rounded-lg"
          required />

        <h3 className="text-lg font-semibold my-2">Available Slots</h3>
        {Object.keys(groupedSlots).length === 0 ? (
          <p className="text-gray-500 mb-4">No slots available. Please try again later.</p>
        ) : (
          Object.keys(groupedSlots).map((date) => (
            <div key={date} className="mb-6">
              <h4 className="font-semibold text-blue-600 mb-2">{date}</h4>
              <div className="grid grid-cols-2 gap-2">
                {groupedSlots[date].map((slot) => (
                  <button
                    type="button"
                    key={slot._id}
                    onClick={() => handleSlotSelect(slot)}
                    className={`px-4 py-2 rounded-lg border 
                      ${formData.slotId === slot._id ? "bg-blue-600 text-white" : "bg-gray-100 hover:bg-blue-100"}`}
                  >
                    {slot.time}
                  </button>
                ))}
              </div>
            </div>
          ))
        )}

        <textarea name="agenda"
          value={formData.agenda}
          onChange={(e) => setFormData({ ...formData, agenda: e.target.value })}
          placeholder="Meeting Agenda"
          className="w-full px-4 py-2 mb-6 border rounded-lg"
          rows="3"
          required />

        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
          Submit Request
        </button>

        {message && <p className="mt-4 text-center text-sm text-gray-700">{message}</p>}
      </form>
    </div>
  );
};

export default BookingForm;
