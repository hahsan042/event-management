"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

const HomeEvents = ({ limit = 6 }) => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch("https://event-management-six-beta.vercel.app/api/events"); // fetch all events
        const data = await res.json();

        // Sort by priority descending then date ascending
        const sorted = data.sort((a, b) => {
          if (b.priority !== a.priority) return b.priority - a.priority;
          return new Date(a.date) - new Date(b.date);
        });

        setEvents(sorted); // store all events
      } catch (err) {
        console.error(err);
        setEvents([]);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  if (loading) return <p className="text-center mt-8 text-gray-700">Loading events...</p>;
  if (events.length === 0) return <p className="text-center mt-8 text-gray-700">No events found</p>;

  return (
    <div className="container mx-auto px-4 py-16 bg-white">

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {events.slice(0, limit).map((event) => (
         <div key={event._id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition transform">
  <img src={event.image || "https://via.placeholder.com/400x300"} alt={event.name} className="h-48 w-full object-cover" />
  <div className="p-4">
    <h3 className="text-xl font-semibold mb-1 text-gray-900">{event.name}</h3>
    <p className="text-gray-500 mb-1">{new Date(event.date).toLocaleDateString()}</p>
    <p className="text-gray-500 mb-1 capitalize">{event.type}</p>
    <p className={`font-semibold mb-2 ${event.status === "completed" ? "text-green-600" : "text-red-600"}`}>
      {event.status}
    </p>
    <p className="text-gray-600 mb-2 line-clamp-2">{event.shortDescription || event.description}</p>
    <p className="font-bold text-blue-600 mb-2">{event.price ? `$${event.price}` : "Free"}</p>
    <Link href={`/events/${event._id}`} className="block text-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-teal-500 transition mt-2">
      View Details
    </Link>
  </div>
</div>

        ))}
      </div>
    </div>
  );
};

export default HomeEvents;
