"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, Microscope, Cpu, Sparkles, ArrowRight } from "lucide-react";
import ContactInfoBar from "@/components/sections/ContactInfoBar";
import CTABanner from "@/components/sections/CTABanner";

export default function TrainingPage() {
  const focusAreas = [
    {
      icon: Cpu,
      title: "Digital Dentistry & 3D Scanning",
      desc: "Hands-on exposure to optical intraoral scanning, 3D CBCT interpretation, and CAD/CAM restorative workflows.",
    },
    {
      icon: Microscope,
      title: "Micro-Endodontic Protocols",
      desc: "Magnification-assisted root canal techniques focused on precision access, canal localization, and conservative tooth preservation.",
    },
    {
      icon: Sparkles,
      title: "Aesthetic & Smile Design",
      desc: "Clinical planning for veneers, minimally invasive composite bonding, and prosthodontic smile rehabilitation.",
    },
    {
      icon: BookOpen,
      title: "Clinical Case Discussions",
      desc: "Structured case-based learning covering diagnosis, treatment sequencing, and interdisciplinary dental care.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Text-only Header (no banner image) */}
      <section className="py-12 md:py-16 px-6 bg-[#FFF8EE] border-b border-border-neutral text-center">
        <div className="max-w-4xl mx-auto flex flex-col items-center justify-center space-y-4">
          <span className="font-montserrat font-bold text-xs uppercase tracking-widest text-[#62826B]">
            CONTINUING DENTAL EDUCATION
          </span>
          <h1 className="font-caudex font-bold text-3xl sm:text-4xl md:text-5xl text-primary leading-tight">
            Clinical Training &amp; Workshops
          </h1>
          <div className="w-16 h-1 bg-primary rounded-full" />
          <p className="font-instrument text-sm md:text-base text-text-dark/85 max-w-2xl leading-relaxed pt-1">
            At DDS Dental Clinic in Model Colony, Shivajinagar, Pune, our clinical training initiatives share practical experience in modern digital dentistry, magnification-assisted endodontics, and conservative aesthetic care.
          </p>
        </div>
      </section>

      <ContactInfoBar />

      {/* Training Focus Areas */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="font-montserrat font-bold text-xs uppercase tracking-widest text-primary">
              LEARNING MODULES
            </span>
            <h2 className="font-caudex font-bold text-2xl md:text-3xl text-primary">
              Core Training Focus Areas
            </h2>
            <p className="font-instrument text-sm md:text-base text-text-dark/80 leading-relaxed">
              Explore our clinical training domains designed for dental graduates and practicing clinicians seeking structured, workflow-oriented guidance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {focusAreas.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="bg-[#FFF8EE]/60 rounded-[24px] p-7 border border-border-neutral/60 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col space-y-4"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#380920] text-white flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-caudex font-bold text-xl text-primary">
                    {item.title}
                  </h3>
                  <p className="font-instrument text-sm text-text-dark/85 leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Inquiry Box */}
          <div className="mt-16 bg-[#FFF8EE] rounded-[28px] p-8 md:p-12 border border-border-neutral/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="font-montserrat font-bold text-xs uppercase tracking-widest text-[#62826B]">
                WORKSHOP INQUIRIES
              </span>
              <h2 className="font-caudex font-bold text-2xl md:text-3xl text-primary">
                Interested in Upcoming Training Sessions?
              </h2>
              <p className="font-instrument text-sm md:text-base text-text-dark/85 leading-relaxed">
                Reach out to our team in Model Colony, Pune for upcoming workshop schedules, observation opportunities, and clinical mentorship details.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#380920] hover:bg-[#380920]/90 text-white font-instrument text-sm font-semibold px-7 py-3.5 rounded-[12px] transition-all duration-200 shadow-md hover:scale-[1.02] flex-shrink-0"
            >
              <span>Contact for Training</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
