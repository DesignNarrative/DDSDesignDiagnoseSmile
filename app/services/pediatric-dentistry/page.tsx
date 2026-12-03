"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, Clock, Mail } from "lucide-react";
import CTABanner from "@/components/sections/CTABanner";
import ContactInfoBar from "@/components/sections/ContactInfoBar";
import RelatedTreatments from "@/components/sections/RelatedTreatments";

export default function PediatricDentistry() {
  const services = [
    {
      title: "Routine Dental Check-ups",
      desc: "Regular examinations help monitor oral development and detect dental issues early.",
    },
    {
      title: "Preventive Dental Care",
      desc: "Professional cleaning, fluoride application, and dental sealants to protect growing teeth.",
    },
    {
      title: "Tooth-Coloured Fillings",
      desc: "Safe, aesthetic restorations for cavities while maintaining a natural appearance.",
    },
    {
      title: "Emergency Care",
      desc: "Immediate care for dental injuries, toothaches, or broken teeth.",
    },
    {
      title: "Habit Counseling",
      desc: "Guidance for thumb sucking, tongue thrusting, pacifier habits, and other oral habits affecting dental development.",
    },
    {
      title: "Infant Oral Health Exams",
      desc: "Gentle exams for babies to monitor development and guide parents on early dental care.",
    },
  ];

  const stages = [
    {
      title: "0–2 Years: First Tooth, First Visit",
      bullets: [
        "Oral health guidance for parents",
        "Teething support",
        "Early cavity prevention",
      ],
    },
    {
      title: "3-6 Years: Healthy Habits Begin",
      bullets: [
        "Routine dental check-ups",
        "Fluoride treatments",
        "Dental sealants",
        "Brushing education",
      ],
    },
    {
      title: "7-12 Years: Growing Smiles",
      bullets: [
        "Monitoring permanent teeth",
        "Space maintainers",
        "Early orthodontic assessments",
        "Sports mouthguards",
      ],
    },
    {
      title: "Teen Years: Confident Smiles",
      bullets: [
        "Orthodontic guidance",
        "Wisdom teeth monitoring",
        "Cosmetic dental care",
        "Preventive maintenance",
      ],
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* 1. Hero / Top Banner */}
      <section className="relative w-full overflow-hidden bg-[#FFF8EE]">
        {/* Desktop / Laptop Banner (2048x768) */}
        <div className="hidden md:block relative w-full aspect-[2048/768] min-h-[360px]">
          <Image
            src="/images/banners/pediatric-warm-pc.webp"
            alt="Warm Pediatric Dentistry Smile Banner"
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
        </div>
        {/* Mobile Banner (1163x1352) */}
        <div className="block md:hidden relative w-full aspect-[1163/1353] min-h-[300px]">
          <Image
            src="/images/banners/pediatric-healthy-mob.webp"
            alt="Gentle Beginnings Healthy Smiles"
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
        </div>
      </section>

      {/* 2. Contact Info Bar */}
      <ContactInfoBar />

      {/* 3. Overview Section */}
      <section className="py-20 bg-[#FFF8EE]">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Image */}
          <div className="lg:col-span-5 relative h-[300px] md:h-[380px] w-full rounded-[24px] overflow-hidden shadow-lg border border-border-neutral bg-white">
            <Image
              src="/images/281.jpg"
              alt="Making Every Child's Dental Visit Comfortable & Fun"
              fill
              className="object-cover"
            />
          </div>

          {/* Right Text */}
          <div className="lg:col-span-7 space-y-6">
            <span className="font-montserrat font-bold text-xs uppercase tracking-widest text-[#62826B]">
              PEDIATRIC DENTISTRY
            </span>
            <h1 className="font-caudex font-bold text-2xl md:text-3xl lg:text-4xl text-primary leading-tight">
              Making Every Child&rsquo;s Dental Visit Comfortable &amp; Fun.
            </h1>
            <p className="font-instrument text-base md:text-lg text-text-dark leading-relaxed">
              At DDS Dental, we specialize in providing gentle, fear-free care that puts young patients at ease. Our team is dedicated to creating positive dental experiences, laying the foundation for a lifetime of healthy smiles in a warm, welcoming environment.
            </p>
          </div>
        </div>
      </section>

      {/* 4. GIF / Video Section */}
      <section className="py-12 bg-white flex justify-center border-t border-b border-border-neutral/30">
        <div className="max-w-4xl w-full px-6">
          <div className="relative aspect-video rounded-[24px] overflow-hidden shadow-lg border border-border-neutral bg-[#FFF8EE]">
            <Image
              src="/images/download_2.gif"
              alt="Animated Dental Treatment demonstration"
              fill
              className="object-cover object-center"
              unoptimized
            />
          </div>
        </div>
      </section>

      {/* 5. Our Pediatric Dental Services Section */}
      <section className="py-20 bg-[#FFF8EE]/60">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center space-y-4">
            <span className="font-montserrat font-bold text-xs uppercase tracking-widest text-primary">
              TREATMENTS AVAILABLE
            </span>
            <h2 className="font-caudex font-bold text-3xl md:text-4xl text-primary leading-tight">
              Our Pediatric Dental Services
            </h2>
            <div className="w-16 h-1 bg-primary rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 border border-border-neutral/30 shadow-sm flex flex-col justify-start hover:shadow-md transition-shadow duration-300"
              >
                <h3 className="font-caudex font-bold text-lg text-primary mb-3">
                  {item.title}
                </h3>
                <p className="font-instrument text-sm text-text-dark/85 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Growing Smiles Through Every Stage Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <span className="font-montserrat font-bold text-xs uppercase tracking-widest text-[#62826B]">
                DEVELOPMENT PHASES
              </span>
              <h2 className="font-caudex font-bold text-3xl md:text-4xl text-primary leading-tight">
                Growing Smiles Through Every Stage.
              </h2>
              <p className="font-instrument text-sm md:text-base text-text-dark/80">
                We care for your child&rsquo;s dental needs at every stage of development.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              {stages.map((stage, i) => (
                <div key={i} className="space-y-2.5">
                  <h4 className="font-caudex font-bold text-sm md:text-base text-primary">
                    {stage.title}
                  </h4>
                  <ul className="space-y-1">
                    {stage.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs md:text-sm text-text-dark/70 font-medium">
                        <span className="text-[#61826B]">•</span>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image Collage */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-4 relative">
              <div className="col-span-6 space-y-4">
                <div className="relative h-[150px] md:h-[180px] w-full rounded-[16px] overflow-hidden border border-border-neutral bg-white shadow-sm">
                  <Image
                    src="/images/2149206290.jpg"
                    alt="Child dental checkup"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-[150px] md:h-[180px] w-full rounded-[16px] overflow-hidden border border-border-neutral bg-white shadow-sm">
                  <Image
                    src="/images/cute-kid-dentist.jpg"
                    alt="Dentist explaining care"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="col-span-6 relative h-[316px] md:h-[376px] w-full rounded-[16px] overflow-hidden border border-border-neutral bg-white shadow-sm">
                <Image
                  src="/images/close-up-boy-dentist.jpg"
                  alt="Dentist examining tooth"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Parent Visit Preparation Section */}
      <section className="py-14 bg-[#FFF8EE]/50 border-t border-primary/5">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-white rounded-2xl p-8 border border-border-neutral/30 shadow-sm space-y-3">
            <h2 className="font-caudex font-bold text-2xl text-primary">
              Preparing Your Child for a Positive Dental Visit
            </h2>
            <p className="font-instrument text-sm md:text-base text-text-dark/85 leading-relaxed">
              Scheduling morning check-ups when children are rested, speaking positively about counting teeth, and bringing younger patients for early familiarity visits help reduce anxiety. Routine preventive monitoring also allows our team to track jaw growth, baby-tooth spacing, and brushing habits comfortably as your child grows.
            </p>
          </div>
        </div>
      </section>

      <RelatedTreatments
        bgClass="bg-white"
        intro="As children transition from primary teeth to permanent teeth, early alignment screening and family preventive visits support healthy development."
        items={[
          {
            title: "Orthodontics & Invisalign First",
            description: "Early jaw growth guidance and clear aligner screening around age 7 and above.",
            href: "/services/orthodontics",
          },
          {
            title: "General & Family Dentistry",
            description: "Preventive cleanings, fillings, and check-ups for teens, parents, and grandparents.",
            href: "/services/general-dentistry",
          },
          {
            title: "Our Dental Health Blog",
            description: "Read practical articles on preventive check-ups and children's oral health.",
            href: "/blog",
          },
        ]}
      />

      {/* 7. CTA Section */}
      <CTABanner />
      
    </div>
  );
}