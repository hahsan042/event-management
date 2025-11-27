"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { auth } from "../lib/firebase.init";
import { onAuthStateChanged } from "firebase/auth";

export default function Dashboard() {
  const [currentUser, setCurrentUser] = useState(null);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Check login status
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });
    return () => unsubscribe();
  }, []);

  // Fetch events for current user
  useEffect(() => {
    if (!currentUser) return;

    async function fetchEvents() {
      try {
        setLoading(true);
        const res = await fetch(`https://event-management-six-beta.vercel.app/api/events/user/${currentUser.uid}`);
        if (!res.ok) throw new Error("Failed to fetch events");

        const data = await res.json();
        setEvents(data);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    }

    fetchEvents();
  }, [currentUser]);

  // If user is not logged in
  if (!currentUser) return <p className="text-center mt-10 text-red-600">Please login to see your events</p>;

  // While fetching
  if (loading) return <p className="text-center mt-10">Loading your events...</p>;

  // If error occurs
  if (error) return <p className="text-center mt-10 text-red-600">{error}</p>;

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6 text-center">Dashboard</h1>

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Your Events</h2>
        <Link
          href="/addproduct"
          className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 transition"
        >
          Add New Event
        </Link>
      </div>

      {events.length === 0 ? (
        <p className="text-center text-gray-500">You have no events</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full table-auto border-collapse border border-gray-200">
            <thead>
              <tr className="bg-gray-100">
                <th className="border px-4 py-2 text-left">Title</th>
                <th className="border px-4 py-2 text-left">Date</th>
                <th className="border px-4 py-2 text-left">Price</th>
                <th className="border px-4 py-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {events.map((event) => (
                <tr key={event._id} className="hover:bg-gray-50">
                  <td className="border px-4 py-2">{event.title}</td>
                  <td className="border px-4 py-2">{new Date(event.date).toLocaleDateString()}</td>
                  <td className="border px-4 py-2">${event.price}</td>
                  <td className="border px-4 py-2 flex gap-2">
                    <Link
                      href={`/events/${event._id}`}
                      className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                    >
                      View
                    </Link>
                    <Link
                      href={`/manage-events/edit/${event._id}`}
                      className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={async () => {
                        if (!confirm("Are you sure you want to delete this event?")) return;
                        try {
                          const res = await fetch(`https://event-management-six-beta.vercel.app/api/events/${event._id}`, {
                            method: "DELETE",
                          });
                          if (!res.ok) throw new Error("Failed to delete event");
                          // Remove deleted event from state
                          setEvents(events.filter((e) => e._id !== event._id));
                          alert("Event deleted successfully!");
                        } catch (err) {
                          alert(err.message || "Something went wrong");
                        }
                      }}
                      className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
