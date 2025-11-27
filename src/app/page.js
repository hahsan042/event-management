"use client";

import Image from "next/image";
import HeroBanner from "../components/HeroBanar";
import FeaturesSection from "../components/FeaturesSection";
import HomeEvents from "../components/HomeEvents";
import Testimonials from "../components/tesxtimonial";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen w-full font-sans">
      
      {/* Hero Section */}
      <section className="w-full relative">
        <HeroBanner />
      </section>


       <HomeEvents />
          <FeaturesSection />
          <Testimonials></Testimonials>
      
    </div>
  );
}
