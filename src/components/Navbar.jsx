"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { auth } from "../app/lib/firebase.init";
import { onAuthStateChanged, signOut } from "firebase/auth";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Check login status
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // Logout
const handleLogout = async () => {
  await signOut(auth);

  // Delete auth token cookie
  document.cookie = "token=; path=/; max-age=0; SameSite=Lax";

  setDropdownOpen(false);
  setMobileOpen(false);

  // Redirect to login
  window.location.href = "/login";
};

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent"
        >
          Eventify
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <Link href="/" onClick={() => setDropdownOpen(false)} className="text-gray-700 hover:text-blue-600 font-medium transition">
            Home
          </Link>
          <Link href="/events" onClick={() => setDropdownOpen(false)} className="text-gray-700 hover:text-blue-600 font-medium transition">
            Events
          </Link>
          <Link href="/about" onClick={() => setDropdownOpen(false)} className="text-gray-700 hover:text-blue-600 font-medium transition">
            About
          </Link>
          

          {/* Auth Section */}
          {/* Auth Section */}
{!user ? (
  <div className="flex items-center gap-4">
    <Link
      href="/login"
      onClick={() => setDropdownOpen(false)}
      className="bg-gradient-to-r from-blue-600 to-teal-500 text-white px-5 py-2 rounded-lg font-semibold shadow-md hover:from-teal-500 hover:to-blue-600 transition"
    >
      Login
    </Link>

    <Link
      href="/register"
      onClick={() => setDropdownOpen(false)}
      className="border border-blue-500 text-blue-600 px-5 py-2 rounded-lg font-semibold hover:bg-blue-50 transition"
    >
      Register
    </Link>
  </div>
) : (
  <div className="relative">
    <button
      onClick={() => setDropdownOpen(!dropdownOpen)}
      className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-lg text-gray-700 hover:text-blue-600 font-medium transition"
    >
      {/* Show user photo if available */}
      {user.photoURL ? (
        <img
          src={user.photoURL}
          alt="Profile"
          className="w-8 h-8 rounded-full object-cover"
        />
      ) : (
        <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-gray-600">
          {user.displayName ? user.displayName[0] : "U"}
        </div>
      )}
      {user.displayName || "User"} ▼
    </button>

    {dropdownOpen && (
      <div className="absolute right-0 mt-2 w-48 bg-white shadow-xl rounded-lg border border-gray-200">
        <Link
          href="/dashboard"
          onClick={() => setDropdownOpen(false)}
          className="block px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition"
        >
          Dashboard
        </Link>

        <Link
          href="/update-profile"
          onClick={() => setDropdownOpen(false)}
          className="block px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition"
        >
          Update Profile
        </Link>

        <button
          onClick={handleLogout}
          className="w-full text-left px-4 py-2 hover:bg-red-50 transition text-red-600 font-medium"
        >
          Logout
        </button>
      </div>
    )}
  </div>
)}

        </div>

        {/* Mobile Menu Icon */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-2xl text-gray-700"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white shadow-lg border-t px-6 py-4 space-y-2">
          <Link href="/" onClick={() => setMobileOpen(false)} className="block py-2 text-gray-700 hover:text-blue-600 font-medium transition">
            Home
          </Link>
          <Link href="/events" onClick={() => setMobileOpen(false)} className="block py-2 text-gray-700 hover:text-blue-600 font-medium transition">
            Events
          </Link>
          <Link href="/about" onClick={() => setMobileOpen(false)} className="block py-2 text-gray-700 hover:text-blue-600 font-medium transition">
            About
          </Link>
          

          {!user ? (
            <>
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="block py-2 bg-gradient-to-r from-blue-600 to-teal-500 text-white px-4 rounded-lg font-semibold"
              >
                Login
              </Link>

              <Link
                href="/register"
                onClick={() => setMobileOpen(false)}
                className="block py-2 border border-blue-500 text-blue-600 px-4 rounded-lg font-semibold"
              >
                Register
              </Link>
            </>
          ) : (
            <>
              <Link href="/dashboard" onClick={() => setMobileOpen(false)} className="block py-2 text-gray-700 hover:text-blue-600 font-medium transition rounded">
                Dashboard
              </Link>
              <Link href="/update-profile" onClick={() => setMobileOpen(false)} className="block py-2 text-gray-700 hover:text-blue-600 font-medium transition rounded">
                Update Profile
              </Link>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 hover:bg-red-50 text-red-600 font-medium rounded"
              >
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
