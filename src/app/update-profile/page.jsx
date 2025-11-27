"use client";

import { useState, useEffect } from "react";
import { auth } from "../lib/firebase.init";
import { onAuthStateChanged, updateProfile, updateEmail } from "firebase/auth";
import { useRouter } from "next/navigation";

export default function UpdateProfilePage() {
  const [currentUser, setCurrentUser] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  // Listen for logged-in user
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setCurrentUser(user);
        setName(user.displayName || "");
        setEmail(user.email || "");
        setPhotoURL(user.photoURL || "");
      } else {
        setCurrentUser(null);
        router.push("/login"); // redirect if not logged in
      }
    });

    return () => unsubscribe();
  }, [router]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!currentUser) return;

    setLoading(true);
    setMessage("");

    try {
      // Update display name & photo URL
      await updateProfile(currentUser, {
        displayName: name,
        photoURL: photoURL,
      });

      // Update email if changed
      if (email !== currentUser.email) {
        await updateEmail(currentUser, email);
      }

      setMessage("Profile updated successfully!");
    } catch (err) {
      console.error(err);
      setMessage("Failed to update profile: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!currentUser) return <p className="text-center mt-10 text-red-600">Loading user...</p>;

  return (
    <div className="container mx-auto px-4 py-10 max-w-lg">
      <h1 className="text-3xl font-bold mb-6">Update Profile</h1>
      {message && <p className="mb-4 text-green-600">{message}</p>}

      <form onSubmit={handleUpdate} className="space-y-4">
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border px-4 py-2 rounded-lg"
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border px-4 py-2 rounded-lg"
        />
        <input
          type="text"
          placeholder="Profile Photo URL"
          value={photoURL}
          onChange={(e) => setPhotoURL(e.target.value)}
          className="w-full border px-4 py-2 rounded-lg"
        />
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 rounded-lg ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 text-white hover:bg-blue-700"}`}
        >
          {loading ? "Updating..." : "Update Profile"}
        </button>
      </form>
    </div>
  );
}
