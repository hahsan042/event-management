"use client";

import { useEffect, useState } from "react";

export default function EventBookingsAdmin({ eventId }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBookings() {
      try {
        const res = await fetch(`https://event-management-six-beta.vercel.app/api/bookings/event/${eventId}`);
        const data = await res.json();
        setBookings(data);
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    }
    fetchBookings();
  }, [eventId]);

  const handleStatusChange = async (bookingId, status) => {
    try {
      const res = await fetch(`https://event-management-six-beta.vercel.app/api/bookings/${bookingId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      alert(data.message);
      setBookings(prev =>
        prev.map(b => (b._id === bookingId ? { ...b, status } : b))
      );
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  if (loading) return <p className="text-center mt-20">Loading bookings...</p>;
  if (!bookings.length) return <p className="text-center mt-20">No bookings found</p>;

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-6">Manage Bookings</h1>

      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Email</th>
            <th className="border px-4 py-2">Status</th>
            <th className="border px-4 py-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map(booking => (
            <tr key={booking._id}>
              <td className="border px-4 py-2">{booking.userInfo.name}</td>
              <td className="border px-4 py-2">{booking.userInfo.email}</td>
              <td className="border px-4 py-2">{booking.status}</td>
              <td className="border px-4 py-2 space-x-2">
                <button
                  disabled={booking.status === "accepted"}
                  onClick={() => handleStatusChange(booking._id, "accepted")}
                  className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700 disabled:opacity-50"
                >
                  Approve
                </button>
                <button
                  disabled={booking.status === "rejected"}
                  onClick={() => handleStatusChange(booking._id, "rejected")}
                  className="bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700 disabled:opacity-50"
                >
                  Reject
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
