// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";

// export default function MyEventsPage({ userId }) {
//   const [events, setEvents] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (!userId) return;

//     async function fetchEvents() {
//       try {
//         const res = await fetch(`https://event-management-six-beta.vercel.app/api/events/user/${userId}`);
//         const data = await res.json();
//         setEvents(data);
//       } catch (err) {
//         console.error(err);
//         setEvents([]);
//       } finally {
//         setLoading(false);
//       }
//     }

//     fetchEvents();
//   }, [userId]);

//   if (loading) return <p className="text-center mt-10">Loading your events...</p>;
//   if (!events.length) return <p className="text-center mt-10">You have no events</p>;

//   return (
//     <div className="container mx-auto px-4 py-8">
//       <h1 className="text-3xl font-bold mb-6">My Events</h1>
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {events.map((event) => (
//           <div key={event._id} className="border rounded-lg p-4 shadow hover:shadow-lg transition">
//             <img
//               src={event.image || "https://via.placeholder.com/400x200"}
//               alt={event.title}
//               className="w-full h-48 object-cover rounded"
//             />
//             <h2 className="text-xl font-semibold mt-3">{event.title}</h2>
//             <p className="text-gray-600 mt-1">{event.description}</p>
//             {event.price && <p className="mt-2"><strong>Price:</strong> ${event.price}</p>}
//             <p><strong>Date:</strong> {new Date(event.date).toLocaleDateString()}</p>
//             <p><strong>Location:</strong> {event.location}</p>
//             <Link
//               href={`/events/${event._id}`}
//               className="inline-block mt-3 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//             >
//               View Details
//             </Link>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }


"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function MyEventsPage({ userId }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return; // wait for userId from auth
    async function fetchEvents() {
      try {
        const res = await fetch(`https://event-management-six-beta.vercel.app/api/events/user/${userId}`);
        if (!res.ok) throw new Error("Failed to fetch events");
        const data = await res.json();
        setEvents(data);
      } catch (err) {
        console.error(err);
        setEvents([]);
      } finally {
        setLoading(false);
      }
    }
    fetchEvents();
  }, [userId]);

  if (loading) return <p className="text-center mt-10">Loading your events...</p>;
  if (!events.length) return <p className="text-center mt-10">You have no events</p>;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">My Events</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event) => (
          <div key={event._id} className="border rounded-lg p-4 shadow hover:shadow-lg transition">
            <img
              src={event.image || "https://via.placeholder.com/400x200"}
              alt={event.title}
              className="w-full h-48 object-cover rounded"
            />
            <h2 className="text-xl font-semibold mt-3">{event.title}</h2>
            <p className="text-gray-600 mt-1">{event.description}</p>
            {event.price && <p className="mt-2"><strong>Price:</strong> ${event.price}</p>}
            {event.date && (
              <p>
                <strong>Date:</strong>{" "}
                {new Date(event.date).toLocaleDateString("en-US")}
              </p>
            )}
            {event.location && <p><strong>Location:</strong> {event.location}</p>}
            <Link
              href={`/events/${event._id}`}
              className="inline-block mt-3 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
