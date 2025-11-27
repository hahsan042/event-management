import Link from 'next/link';
import React from 'react';

const HeroBanner = () => {
  return (
    <div className="relative h-screen flex items-center">
      {/* Optional subtle overlay or gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-white to-gray-100"></div>

      {/* Content */}
      <div className="relative z-10 container mx-auto text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4 drop-shadow-lg">
          Make Every Event Unforgettable
        </h1>
        <p className="text-lg md:text-2xl text-gray-700 mb-8 drop-shadow-md">
          Premium event management services for weddings, corporate programs, and private parties.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            href="/events"
            className="bg-gradient-to-r from-blue-600 to-teal-500 text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:from-teal-500 hover:to-blue-600 transition"
          >
            Explore Events
          </Link>
          <Link
            href="/contact"
            className="bg-gray-100 text-blue-600 px-6 py-3 rounded-lg font-semibold shadow-lg hover:bg-gray-200 transition"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
