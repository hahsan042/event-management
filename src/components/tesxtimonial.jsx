// components/Testimonials.jsx
"use client";

import Image from "next/image";
import { motion } from "framer-motion";

// Import your local images
import aliceImg from "../image/alice.png";
import michaelImg from "../image/jon.png";
import saraImg from "../image/alice.png";

const testimonials = [
  {
    name: "Alice Johnson",
    role: "Event Organizer",
    message: "Event Manager made organizing my conference seamless and stress-free!",
    img: aliceImg,
  },
  {
    name: "Michael Lee",
    role: "Company CEO",
    message: "Booking and managing events has never been easier. Highly recommend!",
    img: michaelImg,
  },
  {
    name: "Sara Williams",
    role: "Wedding Planner",
    message: "A beautiful and intuitive platform for managing all my clients’ events.",
    img: saraImg,
  },
];

export default function Testimonials() {
    
  return (
    <section className="bg-gradient-to-br from-purple-900 via-indigo-800 to-blue-900 py-16 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-extrabold text-center mb-12 text-indigo-300">
          What Our Users Say
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg flex flex-col items-center text-center"
            >
                <div className="w-20 h-20 rounded-full overflow-hidden mb-4 border-2 border-indigo-400">
  <Image
    src={t.img}
    alt={t.name}
    width={80}
    height={80}
    className="object-cover w-full h-full"
  />
</div>

              
              <p className="text-gray-200 mb-4">"{t.message}"</p>
              <h3 className="font-semibold text-indigo-300">{t.name}</h3>
              <span className="text-gray-400 text-sm">{t.role}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
