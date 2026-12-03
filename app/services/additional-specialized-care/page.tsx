"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, Clock, Mail, CheckCircle2, ChevronDown } from "lucide-react";
import CTABanner from "@/components/sections/CTABanner";
import ContactInfoBar from "@/components/sections/ContactInfoBar";
import RelatedTreatments from "@/components/sections/RelatedTreatments";

export default function AdditionalSpecializedCarePage() {
  const offerings = [
    {
      title: "Teeth Whitening",
      desc: "In-office and take-home whitening options."
    },
    {
      title: "TMJ Treatment",
      desc: "Diagnosis and management of jaw joint disorders."
    },
    {
      title: "Sedation Dentistry",
      desc: "Anxiety-free care for nervous patients."
    },
    {
      title: "Laser Dentistry",
      desc: "Minimally invasive treatment for soft tissue procedures."
    },
    {
      title: "In-House CBCT Imaging",
      desc: "Advanced 3D diagnostics for precise treatment planning."
    }
  ];

  const points = [
    "Advanced Technology",
    "Experienced Specialists",
    "Personalized Treatment",
    "Comfort-Focused Experience"
  ];

  const faqs = [
    {
      q: "Is professional teeth whitening safe?",
      a: "Yes, professional teeth whitening performed under the supervision of a dentist is entirely safe. We use high-quality, clinically tested whitening agents and protective barriers to shield your gums from sensitivity or irritation."
    },
    {
      q: "When should I seek treatment for TMJ pain?",
      a: "You should seek treatment if you experience persistent jaw pain, difficulty opening or closing your mouth, clicking or popping sounds when chewing, frequent tension headaches, or unexplained neck and shoulder stiffness."
    },
    {
      q: "Will I be awake during sedation dentistry?",
      a: "Yes, with mild to moderate sedation (like nitrous oxide or oral conscious sedation), you remain awake, responsive, and able to follow instructions, but you will feel deeply relaxed and free of anxiety."
    },
    {
      q: "Is laser dentistry painful?",
      a: "Laser dentistry is highly precise and minimally invasive, often eliminating the need for traditional drills or needles. Most soft tissue procedures performed with dental lasers are virtually painless and require little to no local anesthesia."
    },
    {
      q: "Why is CBCT imaging better than traditional X-rays?",
      a: "Cone Beam Computed Tomography (CBCT) provides highly detailed 3D dental reconstructions of your teeth, jawbone, nerve pathways, and surrounding tissues, offering significantly more diagnostic accuracy than flat 2D X-rays for planning implants and surgeries."
    },
    {
      q: "How do I know which specialized treatment is right for me?",
      a: "During a comprehensive diagnostic evaluation, our specialists use 3D imaging and detailed checkups to analyze your symptoms, discussing personalized treatment plans tailored to your specific goals and health needs."
    }
  ];

  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setActiveFaq(activeFaq === idx ? null : idx);
  };

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* ── 1. Header Banner Section ── */}
      <section className="relative w-full overflow-hidden bg-[#FFF8EE]">
        {/* Desktop / Laptop Banner (2046x768) */}
        <div className="hidden md:block relative w-full aspect-[2048/768] min-h-[360px]">
          <Image
            src="/images/banners/additional-care-pc.webp"
            alt="Additional Specialized Dental Care at DDS"
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
        </div>
        {/* Mobile Banner (1163x1353) */}
        <div className="block md:hidden relative w-full aspect-[1163/1353] min-h-[300px]">
          <Image
            src="/images/banners/additional-care-mob.webp"
            alt="Additional Specialized Dental Care at DDS"
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
        </div>
      </section>

      {/* ── 2. Contact Info Bar ── */}
      <ContactInfoBar />

      {/* ── 3. Intro Section (Image Left, Text Right) ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Image ChatGPT Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative aspect-[4/3] w-full rounded-[24px] overflow-hidden shadow-lg border border-border-neutral bg-[#FFF8EE]"
          >
            <Image
              src="/images/service_specialized_main.png"
              alt="Specialized Care consultation at DDS"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </motion.div>

          {/* Right Column: Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 flex flex-col space-y-6"
          >
            <div className="flex flex-col space-y-2">
              <span className="font-montserrat font-bold text-xs uppercase tracking-widest text-[#62826B]">
                SPECIALIZED SERVICES
              </span>
              <h1 className="font-caudex font-bold text-3xl md:text-4xl text-primary leading-tight">
                Additional Specialized Care
              </h1>
              <h3 className="font-caudex font-bold text-lg md:text-xl text-primary/80 leading-relaxed italic">
                Redefining Dental Care with Precision and Technology.
              </h3>
            </div>

            <p className="font-instrument text-text-dark text-sm md:text-base leading-relaxed">
              We believe exceptional dental care goes beyond routine treatments. Our specialized services combine advanced technology with personalized care to deliver comfortable, precise, and efficient treatment experiences tailored to your unique needs.
            </p>

            <div className="pt-2">
              <Link href="/book">
                <button
                  className="bg-[#380920] hover:bg-[#380920]/90 text-white font-instrument text-sm font-semibold px-8 py-3 rounded-[12px] transition-all duration-200 shadow-md hover:scale-[1.02]"
                >
                  Book an Appointment
                </button>
              </Link>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ── 4. Animated GIF Section (Wrapped in Cream spacer) ── */}
      <section className="bg-[#FFF8EE] py-12 flex justify-center">
        <div className="max-w-7xl mx-auto px-6 w-full flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[16/9] w-full max-w-5xl rounded-[24px] overflow-hidden shadow-md border border-border-neutral"
          >
            <Image
              src="/images/specialized_waiting_room.gif"
              alt="DDS waiting lounge experience"
              fill
              className="object-cover"
              unoptimized={true}
            />
          </motion.div>
        </div>
      </section>

      {/* ── 5. What We Offer Section ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center space-y-4">
            <span className="font-montserrat font-bold text-xs uppercase tracking-widest text-primary">
              OUR SPECIALTIES
            </span>
            <h2 className="font-caudex font-bold text-3xl md:text-4xl text-primary leading-tight">
              What we offer in Additional Specialized Care?
            </h2>
            <div className="w-16 h-1 bg-primary rounded-full"></div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center items-stretch">
            {offerings.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="bg-white rounded-2xl p-8 border border-border-neutral/30 shadow-sm flex flex-col justify-start hover:shadow-md transition-shadow duration-300"
              >
                <h3 className="font-caudex font-bold text-lg text-primary mb-3">
                  {item.title}
                </h3>
                <p className="font-instrument text-sm text-text-dark/85 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ── 6. Why Choose DDS (Text Left, Image Right) ── */}
      <section className="py-20 bg-[#380920] text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: List */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col space-y-8"
          >
            <div className="flex flex-col space-y-2">
              <span className="font-montserrat font-bold text-xs uppercase tracking-widest text-[#FFF8EE]/80">
                CLINICAL ADVANTAGES
              </span>
              <h2 className="font-caudex font-bold text-3xl md:text-4xl text-white leading-tight">
                Why Choose DDS for Specialized Care?
              </h2>
            </div>

            {/* List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5 w-full">
              {points.map((point, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-white/80 flex-shrink-0" />
                  <span className="font-instrument text-sm text-white/90 leading-snug">
                    {point}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Image yqdoor.png */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative aspect-[4/3] w-full rounded-[24px] overflow-hidden shadow-lg border border-white/10 bg-[#FFF8EE]"
          >
            <Image
              src="/images/123011500_5120434404649582_7473506318789910937_n (1)1111.jpg"
              alt="Why Choose DDS for Specialized Care"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </motion.div>

        </div>
      </section>

      {/* ── 7. FAQ's Section ── */}
      <section className="py-20 bg-[#FFF8EE]/50">
        <div className="max-w-4xl mx-auto px-6">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center space-y-4">
            <span className="font-montserrat font-bold text-xs uppercase tracking-widest text-primary">
              QUESTIONS &amp; ANSWERS
            </span>
            <h2 className="font-caudex font-bold text-3xl md:text-4xl text-primary leading-tight">
              FAQ’s
            </h2>
            <div className="w-16 h-1 bg-primary rounded-full"></div>
          </div>

          {/* Accordion List */}
          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-border-neutral/30 overflow-hidden shadow-sm transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex items-center justify-between p-6 text-left focus:outline-none hover:bg-neutral-50/50"
                  >
                    <span className="font-caudex font-bold text-primary text-base md:text-lg">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-primary/70 transition-transform duration-300 flex-shrink-0 ml-4 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`transition-all duration-300 ease-in-out ${
                      isOpen ? "max-h-[300px] border-t border-border-neutral/10" : "max-h-0"
                    } overflow-hidden`}
                  >
                    <p className="p-6 font-instrument text-sm text-text-dark/85 leading-relaxed bg-neutral-50/20">
                      {faq.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      <RelatedTreatments
        bgClass="bg-white"
        intro="Our specialized diagnostics, sedation options, and laser protocols integrate seamlessly with cosmetic and restorative dentistry."
        items={[
          {
            title: "Explore Dental Technology",
            description: "Learn about our Orthophos S CBCT, Indilase Laser, and Zoom Whitening systems.",
            href: "/technology",
          },
          {
            title: "Cosmetic Dentistry",
            description: "Combine clinical teeth whitening with veneers or Digital Smile Design.",
            href: "/services/cosmetic-dentistry",
          },
          {
            title: "Oral Surgery",
            description: "Comfortable surgical care supported by in-house 3D imaging and sedation.",
            href: "/services/oral-surgery",
          },
        ]}
      />

      {/* ── 8. CTA Section ── */}
      <CTABanner />

    </div>
  );
}