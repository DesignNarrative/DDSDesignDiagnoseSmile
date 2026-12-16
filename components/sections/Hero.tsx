"use client";

import React from "react";
import { motion } from "framer-motion";
import { Phone, Clock, Mail } from "lucide-react";
import ContactInfoBar from "@/components/sections/ContactInfoBar";



export default function Hero() {
  return (
    <div className="w-full flex flex-col">
      {/* ── PART 1: Main Banner section with responsive video background ── */}
      <section className="relative w-full h-[65vh] sm:h-[75vh] md:h-[85vh] lg:h-[90vh] min-h-[300px] sm:min-h-[450px] md:min-h-[550px] overflow-hidden flex items-center bg-[#FFF8EE]">
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          {/* Mobile view banner */}
          <video
            src="/images/Videos/dental specilists in shivaji nagar.mp4"
            aria-label="DDS Dental Clinic Mobile Banner"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover object-top md:hidden"
          />
          {/* Desktop/Tablet view banner */}
          <video
            src="/images/Videos/dental specilists in pune.mp4"
            aria-label="DDS Dental Clinic Desktop Banner"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover object-top hidden md:block"
          />
        </div>
      </section>

      {/* ── PART 2: Dark Brown Contact & Info Bar ── */}
      <ContactInfoBar showGoogleRating={false} />
    </div>
  );
}
