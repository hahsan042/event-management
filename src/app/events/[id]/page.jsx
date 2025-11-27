"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function EventDetailsPage() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchEvent() {
      try {
        const res = await fetch(`https://event-management-six-beta.vercel.app/api/events/${id}`);
        if (!res.ok) throw new Error("Event not found");
        const data = await res.json();
        setEvent(data);
      } catch (err) {
        console.error(err);
        setEvent(null);
      } finally {
        setLoading(false);
      }
    }

    fetchEvent();
  }, [id]);

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (!event) return <p className="text-center mt-10">Event not found</p>;

  return (
    <div className="container mx-auto px-4 py-10">
      {/* Event Image */}
      <div className="w-full h-96 md:h-[500px] overflow-hidden rounded-lg shadow mb-6">
        <img
          src={event.image || "https://via.placeholder.com/800x400"}
          alt={event.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Event Title */}
      <h1 className="text-4xl font-bold mb-4">{event.title}</h1>

      {/* Event Description */}
      <p className="text-gray-700 mb-6">{event.description}</p>

      {/* Event Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <p><strong>Date:</strong> {new Date(event.date).toLocaleDateString()}</p>
          <p><strong>Time:</strong> {event.time}</p>
          <p><strong>Location:</strong> {event.location}</p>
          <p><strong>Type:</strong> {event.type}</p>
          <p><strong>Status:</strong> {event.status}</p>
        </div>

        {event.parents && (
          <div>
            <p><strong>Father:</strong> {event.parents.father}</p>
            <p><strong>Mother:</strong> {event.parents.mother}</p>
          </div>
        )}
      </div>

      <Link
        href="/events"
        className="mt-4 inline-block bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition"
      >
        ← Back to All Events
      </Link>
    </div>
  );
}
