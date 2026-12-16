"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function CTABanner() {
  return (
    <section className="relative w-full h-[220px] md:h-[260px] overflow-hidden flex items-center bg-primary">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/3037082222.jpg"
          alt="Book dental care session"
          fill
          className="object-cover"
          priority
        />
        {/* Subtle overlay to keep white text readable while maintaining image clarity */}
        <div className="absolute inset-0 bg-black/35" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="flex items-center justify-center text-center">
          {/* Text */}
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-caudex font-bold text-2xl sm:text-3xl md:text-4xl text-white leading-tight"
          >
            Ready to book your dental care session?
          </motion.h2>
        </div>
      </div>
    </section>
  );
}
