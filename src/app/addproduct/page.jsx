"use client";

import { useState, useEffect } from "react";
import { auth } from "../lib/firebase.init";
import { onAuthStateChanged } from "firebase/auth";

export default function AddEventPage() {
  const [currentUser, setCurrentUser] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState(""); // price state
  const [father, setFather] = useState("");
  const [mother, setMother] = useState("");
  const [type, setType] = useState("birth");
  const [status, setStatus] = useState("completed");
  const [image, setImage] = useState("");
  const [message, setMessage] = useState("");

  // Listen for logged-in user
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user || null);
    });
    return () => unsubscribe();
  }, []);

  if (!currentUser) {
    return <p className="text-center mt-10 text-red-600">Please login to add events</p>;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !description || !date || !location) {
      setMessage("Please fill all required fields");
      return;
    }

    const newEvent = {
      userId: currentUser.uid,
      title,
      description,
      date,
      time,
      location,
      price, // include price
      parents: { father, mother },
      type,
      status,
      image,
    };

    try {
      const res = await fetch("https://event-management-six-beta.vercel.app/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newEvent),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || "Failed to create event");
      } else {
        setMessage("Event created successfully!");
        // Reset form
        setTitle("");
        setDescription("");
        setDate("");
        setTime("");
        setLocation("");
        setPrice(""); // reset price
        setFather("");
        setMother("");
        setType("birth");
        setStatus("completed");
        setImage("");
      }
    } catch (err) {
      console.error(err);
      setMessage("Server error");
    }
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Add New Event</h1>
      {message && <p className="mb-4 text-red-600">{message}</p>}

      <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">
        <input
          type="text"
          placeholder="Title *"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border p-2 rounded"
        />
        <textarea
          placeholder="Description *"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border p-2 rounded"
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full border p-2 rounded"
        />
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="w-full border p-2 rounded"
        />
        <input
          type="text"
          placeholder="Location *"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full border p-2 rounded"
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full border p-2 rounded"
        />
        <input
          type="text"
          placeholder="Father's Name"
          value={father}
          onChange={(e) => setFather(e.target.value)}
          className="w-full border p-2 rounded"
        />
        <input
          type="text"
          placeholder="Mother's Name"
          value={mother}
          onChange={(e) => setMother(e.target.value)}
          className="w-full border p-2 rounded"
        />
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="w-full border p-2 rounded"
        >
          <option value="birth">Birth</option>
          <option value="marriage">Marriage</option>
          <option value="other">Other</option>
        </select>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full border p-2 rounded"
        >
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
        </select>
        <input
          type="text"
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          className="w-full border p-2 rounded"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition"
        >
          Add Event
        </button>
      </form>
    </div>
  );
}
