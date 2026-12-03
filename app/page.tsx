"use client";

import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin } from "lucide-react";

import Hero             from "@/components/sections/Hero";
import ServicesGrid     from "@/components/sections/ServicesGrid";
import AdvancedClinic   from "@/components/sections/AdvancedClinic";
import StatsBar         from "@/components/sections/StatsBar";
import TechSection      from "@/components/sections/TechSection";
import VirtualTourBanner from "@/components/sections/VirtualTourBanner";
import Testimonials     from "@/components/sections/Testimonials";
import CTABanner        from "@/components/sections/CTABanner";
import FAQAccordion     from "@/components/ui/FAQAccordion";
import { faqs }         from "@/lib/data/siteData";

/* ─── Inline 2-column FAQ section ─────────────────────────────────────── */
function FAQSection() {
  const ref      = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const leftFaqs  = faqs.slice(0, 3);   // first 3 on the left column
  const rightFaqs = faqs.slice(3);      // rest on right column

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section label + heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="text-center mb-12 flex flex-col items-center gap-3"
        >
          <span className="font-montserrat font-bold text-xs uppercase tracking-widest text-primary">
            COMMON QUESTIONS
          </span>
          <h2 className="font-caudex font-bold text-3xl md:text-4xl text-primary">
            FAQ&rsquo;s
          </h2>
          <div className="w-14 h-1 bg-primary rounded-full" />
        </motion.div>

        {/* 2-column accordion grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
          <FAQAccordion items={leftFaqs}  className="w-full" />
          <FAQAccordion items={rightFaqs} className="w-full" />
        </div>

      </div>
    </section>
  );
}

/* ─── Home Page ────────────────────────────────────────────────────────── */
export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">

      {/* 1. Hero: dark full-width image → cream split */}
      <Hero />

      {/* 2. Services horizontal carousel */}
      <ServicesGrid />

      {/* Pune's Most Advanced Dental Clinic section */}
      <AdvancedClinic />

      {/* 3. Stats counter bar */}
      <StatsBar />

      {/* 4. High-End Technology cards */}
      <TechSection />

      {/* 5. Full-width virtual tour banner */}
      <VirtualTourBanner />

      {/* 6. 2-column FAQ accordion */}
      <FAQSection />

      {/* 7. Patient testimonials */}
      <Testimonials />

      {/* 8. CTA Banner */}
      <CTABanner />

      {/* 9. Google Maps Location Section */}
      <section className="py-16 md:py-20 bg-[#FFF8EE] border-t border-primary/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <span className="font-montserrat font-bold text-xs uppercase tracking-widest text-[#62826B]">
                LOCATION & DIRECTIONS
              </span>
              <h2 className="font-caudex font-bold text-3xl md:text-4xl text-primary mt-1">
                Find Us on Google Maps
              </h2>
            </div>
            <a
              href="https://www.google.com/maps/place/DDS-+Digital+Dentistry+Specialist/@18.5223136,73.8211891,3303m/data=!3m1!1e3!4m6!3m5!1s0x3bc2c086c27e26eb:0xeaaa4f94877dfb99!8m2!3d18.5325215!4d73.8340809!16s%2Fg%2F1v_s4bxq?entry=ttu&g_ep=EgoyMDI2MDkzMC4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#380920] hover:bg-[#380920]/90 text-white font-instrument text-sm font-semibold px-6 py-3 rounded-xl transition-all duration-200 shadow-md hover:scale-[1.02] flex-shrink-0 w-fit"
            >
              <MapPin className="w-4 h-4 text-cream" />
              <span>Open in Google Maps</span>
              <span>→</span>
            </a>
          </div>

          {/* Interactive Map Frame */}
          <div className="relative w-full h-[360px] sm:h-[450px] md:h-[500px] rounded-3xl overflow-hidden shadow-md border border-border-neutral bg-white">
            <iframe
              title="DDS Digital Dentistry Specialist Google Maps Location"
              src="https://maps.google.com/maps?q=DDS-+Digital+Dentistry+Specialist+Model+Colony+Pune&t=&z=16&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            />
          </div>
        </div>
      </section>

    </div>
  );
}
