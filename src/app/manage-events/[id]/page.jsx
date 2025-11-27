"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { auth } from "../../lib/firebase.init";
import { onAuthStateChanged } from "firebase/auth";

export default function EditEventPage() {
  const router = useRouter();
  const params = useParams();
  const eventId = params.id;

  const [currentUser, setCurrentUser] = useState(null);
  const [eventData, setEventData] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  // Listen for logged-in user
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user || null);
    });
    return () => unsubscribe();
  }, []);

  // Fetch event data
  useEffect(() => {
    if (!currentUser) return;

    const fetchEvent = async () => {
      try {
        const res = await fetch(`https://event-management-six-beta.vercel.app/api/events/${eventId}`);
        const data = await res.json();

        if (!res.ok) {
          setMessage(data.message || "Failed to fetch event");
        } else {
          // Only allow editing if the event belongs to current user
          if (data.userId !== currentUser.uid) {
            setMessage("You are not authorized to edit this event");
          } else {
            setEventData(data);
          }
        }
      } catch (err) {
        console.error(err);
        setMessage("Server error");
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [currentUser, eventId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!eventData) return;

    try {
      const res = await fetch(`https://event-management-six-beta.vercel.app/api/events/${eventId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: currentUser.uid,  // include userId
          title: eventData.title,
          description: eventData.description,
          date: eventData.date,
          time: eventData.time,
          location: eventData.location,
          father: eventData.parents.father,
          mother: eventData.parents.mother,
          type: eventData.type,
          status: eventData.status,
          image: eventData.image,
          price: eventData.price || 0, // price field added
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || "Failed to update event");
      } else {
        alert("Event updated successfully!");
        router.push("/dashboard");
      }
    } catch (err) {
      console.error(err);
      setMessage("Server error");
    }
  };

  if (!currentUser) {
    return <p className="text-center mt-10 text-red-600">Please login to edit events</p>;
  }

  if (loading) return <p className="text-center mt-10">Loading event...</p>;

  if (message) return <p className="text-center mt-10 text-red-600">{message}</p>;

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Edit Event</h1>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">
        <input
          type="text"
          placeholder="Title *"
          value={eventData.title}
          onChange={(e) => setEventData({ ...eventData, title: e.target.value })}
          className="w-full border p-2 rounded"
        />
        <textarea
          placeholder="Description *"
          value={eventData.description}
          onChange={(e) => setEventData({ ...eventData, description: e.target.value })}
          className="w-full border p-2 rounded"
        />
        <input
          type="date"
          value={eventData.date}
          onChange={(e) => setEventData({ ...eventData, date: e.target.value })}
          className="w-full border p-2 rounded"
        />
        <input
          type="time"
          value={eventData.time}
          onChange={(e) => setEventData({ ...eventData, time: e.target.value })}
          className="w-full border p-2 rounded"
        />
        <input
          type="text"
          placeholder="Location *"
          value={eventData.location}
          onChange={(e) => setEventData({ ...eventData, location: e.target.value })}
          className="w-full border p-2 rounded"
        />
        <input
          type="text"
          placeholder="Father's Name"
          value={eventData.parents.father}
          onChange={(e) =>
            setEventData({ ...eventData, parents: { ...eventData.parents, father: e.target.value } })
          }
          className="w-full border p-2 rounded"
        />
        <input
          type="text"
          placeholder="Mother's Name"
          value={eventData.parents.mother}
          onChange={(e) =>
            setEventData({ ...eventData, parents: { ...eventData.parents, mother: e.target.value } })
          }
          className="w-full border p-2 rounded"
        />
        <select
          value={eventData.type}
          onChange={(e) => setEventData({ ...eventData, type: e.target.value })}
          className="w-full border p-2 rounded"
        >
          <option value="birth">Birth</option>
          <option value="marriage">Marriage</option>
          <option value="other">Other</option>
        </select>
        <select
          value={eventData.status}
          onChange={(e) => setEventData({ ...eventData, status: e.target.value })}
          className="w-full border p-2 rounded"
        >
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
        </select>
        <input
          type="number"
          placeholder="Price"
          value={eventData.price || ""}
          onChange={(e) => setEventData({ ...eventData, price: e.target.value })}
          className="w-full border p-2 rounded"
        />
        <input
          type="text"
          placeholder="Image URL"
          value={eventData.image}
          onChange={(e) => setEventData({ ...eventData, image: e.target.value })}
          className="w-full border p-2 rounded"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition"
        >
          Update Event
        </button>
      </form>
    </div>
  );
}
