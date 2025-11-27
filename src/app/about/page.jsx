"use client";

import React from "react";

export default function About() {
  return (
    <div className="container mx-auto px-4 py-16">
      {/* Page Heading */}
      <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">About Eventify</h1>

      {/* About Section */}
      <div className="flex flex-col md:flex-row items-center gap-8">
        <div className="md:w-1/2">
          <img
            src="https://www.gfgmmarketing.com/wp-content/uploads/2021/06/manufacturers-representative-agent-e1624888617205-1110x550.jpg.webp"
            alt="About Eventify"
            className="rounded-xl shadow-lg w-full object-cover"
          />
        </div>

        <div className="md:w-1/2">
          <h2 className="text-2xl font-semibold mb-4 text-gray-700">Who We Are</h2>
          <p className="text-gray-600 mb-4">
            Eventify is a modern event management platform designed to make organizing and attending events
            simple and enjoyable. We help individuals and organizations manage events efficiently,
            providing tools to create, edit, and track events easily.
          </p>
          <p className="text-gray-600 mb-4">
            Our mission is to connect people through meaningful events, ensuring a seamless experience
            for both event organizers and attendees. Whether it’s a small gathering, a workshop, or
            a large-scale event, Eventify makes planning and participation effortless.
          </p>
          <p className="text-gray-600">
            Join us today and explore a world of events designed to bring communities together.
          </p>
        </div>
      </div>

      {/* Mission Section */}
      <div className="mt-16 text-center">
        <h2 className="text-3xl font-bold mb-4 text-gray-800">Our Mission</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          To empower individuals and organizations to create memorable events with ease, fostering connections
          and enhancing experiences for everyone involved.
        </p>
      </div>

      {/* Team Section */}
      <div className="mt-16">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Meet Our Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {/* Team Member */}
          <div className="bg-white shadow-lg rounded-xl p-6 text-center">
            <img
              src="https://scontent.fdac181-1.fna.fbcdn.net/v/t39.30808-6/484100045_2196479060809220_5830587780670749511_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=833d8c&_nc_ohc=rTVAdDsdUBYQ7kNvwE8THCq&_nc_oc=AdnLaZNJWBuyhn-aOGAm5G8pmwxMY4Nc23OBFG76sEkCK0zFa0IsCJKxk1FXmApKUQ0&_nc_zt=23&_nc_ht=scontent.fdac181-1.fna&_nc_gid=Kcd0rkKTHYRCm7k2h89YAQ&oh=00_Afg1IPjSxVtbvaYRDwaNPGMm_6f2jQ6n64oj1dm_9ALOZA&oe=692DBE81"
              alt="John Doe"
              className="w-32 h-32 mx-auto rounded-full mb-4 object-cover"
            />
            <h3 className="text-xl font-semibold mb-2">Ahsan Habib</h3>
            <p className="text-gray-500">Founder & CEO</p>
          </div>

          <div className="bg-white shadow-lg rounded-xl p-6 text-center">
            <img
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt="Jane Smith"
              className="w-32 h-32 mx-auto rounded-full mb-4 object-cover"
            />
            <h3 className="text-xl font-semibold mb-2">Jane Smith</h3>
            <p className="text-gray-500">Lead Designer</p>
          </div>

          <div className="bg-white shadow-lg rounded-xl p-6 text-center">
            <img
              src="https://randomuser.me/api/portraits/men/76.jpg"
              alt="Mike Johnson"
              className="w-32 h-32 mx-auto rounded-full mb-4 object-cover"
            />
            <h3 className="text-xl font-semibold mb-2">Mike Johnson</h3>
            <p className="text-gray-500">Head of Development</p>
          </div>
        </div>
      </div>
    </div>
  );
}
