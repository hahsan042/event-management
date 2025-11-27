"use client";

import { useState } from "react";
import { auth } from "../../lib/firebase.init";
import { sendPasswordResetEmail } from "firebase/auth";
import toast from "react-hot-toast";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleReset = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await sendPasswordResetEmail(auth, email);
      toast.success("Password reset email sent! Check your inbox.");
      setEmail("");
    } catch (err) {
      console.error(err);
      toast.error("Failed to send reset email. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-indigo-800 to-blue-900">
      <div className="backdrop-blur-md bg-white/10 border border-white/20 shadow-2xl rounded-2xl p-8 w-full max-w-md text-white">
        <h2 className="text-2xl font-semibold text-center text-indigo-300 mb-5">
          Reset Password
        </h2>

        <form onSubmit={handleReset} className="space-y-4">
          <div>
            <label className="block mb-1 text-sm text-white/80">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full border border-white/30 rounded-md px-3 py-2 text-white placeholder-white/50 bg-white/10 focus:ring-2 focus:ring-indigo-400 outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 rounded-lg font-semibold bg-indigo-500 hover:bg-indigo-400 text-black transition-all disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send Reset Email"}
          </button>

          <p className="text-center text-sm text-white/70 mt-2">
            Remembered your password?{" "}
            <Link href="/login" className="text-indigo-300 hover:text-indigo-200 underline">
              Log in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
