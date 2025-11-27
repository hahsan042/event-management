"use client";

import { useState } from "react";

export default function BookEventButton({ eventId, user }) {
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user || !eventId) {
      setMessage("User or Event not found!");
      return;
    }

    try {
      const res = await fetch("https://event-management-six-beta.vercel.app/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: user.id,
          eventId,
          userInfo: { name: user.name, email: user.email },
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || "Booking failed");
      } else {
        setMessage("Booking submitted successfully! Pending approval.");
      }
    } catch (err) {
      console.error(err);
      setMessage("Server error");
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Book Now
        </button>
      </form>
      {message && <p className="mt-3 text-red-500">{message}</p>}
    </div>
  );
}
