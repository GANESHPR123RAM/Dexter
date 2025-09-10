import { useEffect, useState } from "react";
import { useAuth } from '../auth/auth';

const OwnerDashboard = () => {
    const [meetings, setMeetings] = useState([]);
    const [approvedMeetings, setApprovedMeetings] = useState([]); 
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const { AuthorizationToken } = useAuth();

    const fetchMeetings = async () => {
        try {
            setLoading(true);
            const res = await fetch("http://localhost:3000/api/meetings/requests", {
                method: "GET",
                headers: { Authorization: AuthorizationToken },
            });
            if (res.ok) {
                const data = await res.json();

                // separate pending vs accepted meetings
                const pending = data.filter((m) => m.status !== "accepted");
                const approved = data.filter((m) => m.status === "accepted");

                setMeetings(pending);
                setApprovedMeetings(approved);
                setMessage(pending.length === 0 ? "No pending meetings 🎉" : "");
            } else {
                setMessage("Failed to fetch meetings.");
            }
        } catch (error) {
            console.error(error);
            setMessage("Error fetching meetings.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMeetings();
    }, []);

    // Approve/Reject meeting
    const handleDecision = async (id, decision) => {
        try {
            const res = await fetch(`http://localhost:3000/api/meetings/${id}/decision`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: AuthorizationToken,
                },
                body: JSON.stringify({ decision }),
            });
            if (res.ok) {
                const updated = await res.json();

                if (decision === "accepted") {
                    setMessage(`✅ Meeting with ${updated.requesterName} has been accepted.`);
                    setApprovedMeetings((prev) => [...prev, updated]);
                } else {
                    setMessage(`❌ Meeting with ${updated.requesterName} has been rejected.`);
                }

                fetchMeetings(); // refresh pending list
            } else {
                setMessage("Failed to update meeting status.");
            }
        } catch (error) {
            console.error(error);
            setMessage("Error updating meeting status.");
        }
    };

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold text-blue-600 mb-6 text-center">
                Owner Dashboard
            </h1>

            {message && (
                <p className="text-center mb-4 text-gray-700">{message}</p>
            )}

            {/* Pending requests */}
            <h2 className="text-2xl font-semibold mb-4">Pending Requests</h2>
            {loading ? (
                <p className="text-center">Loading meetings...</p>
            ) : meetings.length === 0 ? (
                <p className="text-center text-gray-600">No pending meetings 🎉</p>
            ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {meetings.map((meeting) => (
                        <div
                            key={meeting._id}
                            className="bg-white shadow-md rounded-lg p-6 border"
                        >
                            <h2 className="text-xl font-semibold text-gray-800 mb-2">
                                {meeting.requesterName}
                            </h2>
                            <p className="text-gray-600 text-sm mb-1">
                                📧 {meeting.requesterEmail}
                            </p>
                            <p className="text-gray-600 text-sm mb-1">
                                📅 {meeting.date} at {meeting.time}
                            </p>
                            <p className="text-gray-700 mt-2">{meeting.agenda}</p>

                            <div className="flex justify-between mt-4">
                                <button
                                    onClick={() => handleDecision(meeting._id, "accepted")}
                                    className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
                                >
                                    Accept
                                </button>
                                <button
                                    onClick={() => handleDecision(meeting._id, "rejected")}
                                    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                                >
                                    Reject
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Schedule Section */}
            <h2 className="text-2xl font-semibold mt-10 mb-4">Scheduled Meetings</h2>
            {approvedMeetings.length === 0 ? (
                <p className="text-center text-gray-600">No scheduled meetings yet.</p>
            ) : (
                <ul className="space-y-4">
                    {approvedMeetings.map((m) => (
                        <li
                            key={m._id}
                            className="bg-green-50 border-l-4 border-green-600 p-4 rounded"
                        >
                            <p className="font-semibold">{m.requesterName}</p>
                            <p className="text-sm text-gray-600">{m.requesterEmail}</p>
                            <p className="text-gray-800">📅 {m.date} at {m.time}</p>
                            <p className="text-gray-700">{m.agenda}</p>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default OwnerDashboard;
