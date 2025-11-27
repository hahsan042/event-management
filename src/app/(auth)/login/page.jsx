"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { IoEye, IoEyeOff } from "react-icons/io5";
import Link from "next/link";
import toast from "react-hot-toast";
import { auth } from "../../lib/firebase.init";
import { signInWithEmailAndPassword } from "firebase/auth";

export default function LoginPage() {
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

const handleLogin = async (e) => {
  e.preventDefault();
  const email = e.target.email.value;
  const password = e.target.password.value;

  try {
    setLoading(true);

    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const token = await userCredential.user.getIdToken();
    document.cookie = `token=${token}; path=/; max-age=3600; SameSite=Lax`;


    // ⭐ Save token in cookie (secure)
    document.cookie = `token=${token}; path=/; max-age=3600; SameSite=Lax`;

    toast.success("Login successful!");

    window.location.href = "/events"; // redirect
  } catch (err) {
    toast.error("Invalid email or password!");
    console.error(err.message);
  } finally {
    setLoading(false);
  }
};



  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-indigo-800 to-blue-900 relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute w-72 h-72 bg-purple-500/20 rounded-full blur-3xl top-10 left-10 animate-pulse"></div>
        <div className="absolute w-72 h-72 bg-indigo-400/20 rounded-full blur-3xl bottom-10 right-10 animate-pulse"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10 p-6 lg:p-10 text-white"
      >
        
        {/* Left Section */}
        <div className="max-w-lg text-center lg:text-left">
          <h1 className="text-5xl font-extrabold drop-shadow-lg text-indigo-300">
            Welcome Back 🎪
          </h1>
          <p className="mt-4 text-lg text-white/80 leading-relaxed">
            Log in to manage your{" "}
            <span className="text-indigo-400 font-semibold">Event Management System</span> —
            create events, edit schedules, track bookings and more.
          </p>
        </div>

        {/* Login Form */}
        <motion.form
          onSubmit={handleLogin}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md backdrop-blur-md bg-white/10 border border-white/20 shadow-2xl rounded-2xl p-8 space-y-5"
        >
          <h2 className="text-2xl font-semibold text-center text-indigo-300">
            Login to Event Manager
          </h2>

          {/* Email */}
          <div>
            <label className="block mb-1 text-sm text-white/80">Email</label>
            <input
              type="email"
              name="email"
              required
              placeholder="you@example.com"
              className="w-full border border-white/30 rounded-md px-3 py-2 text-white placeholder-white/50 bg-white/10 focus:ring-2 focus:ring-indigo-400 outline-none"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <label className="block mb-1 text-sm text-white/80">Password</label>
            <input
              type={showPass ? "text" : "password"}
              name="password"
              required
              placeholder="••••••••"
              className="w-full border border-white/30 rounded-md px-3 py-2 text-white placeholder-white/50 bg-white/10 focus:ring-2 focus:ring-indigo-400 outline-none"
            />

            <span
              onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-[38px] cursor-pointer text-white/70"
            >
              {showPass ? <IoEye /> : <IoEyeOff />}
            </span>
          </div>

          {/* Forgot Password */}
          <Link
            href="/forgetpass"
            className="text-sm text-indigo-300 hover:text-indigo-200 underline block"
          >
            Forgot password?
          </Link>

          {/* Submit Button */}
          <button
            disabled={loading}
            className="w-full py-2 rounded-lg font-semibold bg-indigo-500 hover:bg-indigo-400 text-black transition-all disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          {/* Register */}
          <p className="text-center text-sm text-white/70">
            Don’t have an account?{" "}
            <Link href="/register" className="text-indigo-300 hover:text-indigo-200 underline">
              Sign up
            </Link>
          </p>
        </motion.form>
      </motion.div>
    </div>
  );
}
