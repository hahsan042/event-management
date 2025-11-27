// components/Footer.jsx
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white relative z-10">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo & Description */}
        <div>
          <h1 className="text-2xl font-bold text-indigo-400 mb-3">Event Manager</h1>
          <p className="text-gray-400">
            Organize, manage, and track your events seamlessly. Join us and make every event memorable.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Quick Links</h2>
          <ul className="space-y-2 text-gray-400">
            <li>
              <Link href="/events" className="hover:text-indigo-400">Events</Link>
            </li>
            <li>
              <Link href="/addproduct" className="hover:text-indigo-400">Create Event</Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-indigo-400">About Us</Link>
            </li>
            
          </ul>
        </div>

        {/* Support Links */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Support</h2>
          <ul className="space-y-2 text-gray-400">
            <li>
              <Link href="#" className="hover:text-indigo-400">FAQ</Link>
            </li>
            <li>
              <Link href="#" className="hover:text-indigo-400">Privacy Policy</Link>
            </li>
            <li>
              <Link href="#" className="hover:text-indigo-400">Terms of Service</Link>
            </li>
            <li>
              <Link href="#" className="hover:text-indigo-400">Support</Link>
            </li>
          </ul>
        </div>

        {/* Social & Newsletter */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Stay Connected</h2>
          <div className="flex space-x-4 mb-4">
            <Link href="#" className="hover:text-indigo-400"><FaFacebookF /></Link>
            <Link href="#" className="hover:text-indigo-400"><FaTwitter /></Link>
            <Link href="#" className="hover:text-indigo-400"><FaInstagram /></Link>
            <Link href="#" className="hover:text-indigo-400"><FaLinkedinIn /></Link>
          </div>
          <p className="text-gray-400 mb-2">Subscribe to our newsletter</p>
          <form className="flex">
            <input
              type="email"
              placeholder="Your email"
              className="w-full px-3 py-2 rounded-l-md bg-gray-800 text-white placeholder-gray-400 outline-none"
            />
            <button className="px-4 py-2 bg-indigo-500 hover:bg-indigo-400 rounded-r-md font-semibold">Subscribe</button>
          </form>
        </div>
      </div>

      <div className="border-t border-gray-800 py-4 text-center text-gray-500">
        &copy; {new Date().getFullYear()} Event Manager. All rights reserved.
      </div>
    </footer>
  );
}
