"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { Phone, Clock, Mail, CheckCircle2 } from "lucide-react";
import BeforeAfterSlider from "@/components/ui/BeforeAfterSlider";
import FAQAccordion from "@/components/ui/FAQAccordion";
import RelatedTreatments from "@/components/sections/RelatedTreatments";
import CTABanner from "@/components/sections/CTABanner";
import ContactInfoBar from "@/components/sections/ContactInfoBar";

export default function CosmeticDentistryPage() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const offerings = [
    {
      title: "Cosmetic Dentistry",
      desc: "Comprehensive smile makeovers tailored to your facial aesthetics."
    },
    {
      title: "Digital Smile Design",
      desc: "Preview your new smile digitally before treatment begins."
    },
    {
      title: "Porcelain & Ceramic Veneers",
      desc: "Natural-looking, stain-resistant smile transformations."
    },
    {
      title: "Hollywood Smile Makeover",
      desc: "Complete aesthetic upgrade for a red-carpet-ready smile."
    },
    {
      title: "Composite Bonding",
      desc: "Quick, conservative fixes for chips, gaps, and discoloration."
    },
    {
      title: "CEREC Same-Day Restorations",
      desc: "Crowns and veneers designed, milled, and fitted in a single visit."
    }
  ];

  const commonProblems = [
    "Stained or Discolored Teeth",
    "Chipped or Cracked Teeth",
    "Uneven Tooth Shape",
    "Gaps Between Teeth",
    "Worn or Short Teeth",
    "Mildly Misaligned Teeth",
    "Uneven Smile Line",
    "Old or Discolored Fillings",
    "Smile Makeover Requirements",
    "Lack of Smile Confidence"
  ];

  const cosmeticFaqs = [
    {
      q: "What happens during a Digital Smile Design consultation?",
      a: "Your dentist evaluates tooth alignment, enamel shade, gum symmetry, and facial proportions using digital scans and photography so you can review aesthetic options before treatment starts."
    },
    {
      q: "How do porcelain veneers differ from composite bonding?",
      a: "Composite bonding uses tooth-colored resin sculpted directly in the clinic for minor chips or small gaps, while porcelain veneers are custom-crafted ceramic shells designed in a lab or via CEREC CAD/CAM for broader aesthetic changes."
    },
    {
      q: "Should teeth and gums be healthy before cosmetic treatment?",
      a: "Yes. Any active tooth decay, gum inflammation, or bite issues are addressed first so cosmetic restorations sit on a stable, healthy foundation."
    },
    {
      q: "How do I care for cosmetic veneers or bonded teeth?",
      a: "Brushing twice daily with non-abrasive toothpaste, flossing gently, avoiding biting hard objects like ice or pens, and attending regular check-ups help preserve surface luster and margins."
    }
  ];

  const beforeAfterSliders = [
    {
      id: "case-1",
      title: "Smile Symmetry Correction",
      desc: "Stained and misaligned teeth aligned perfectly using ultra-thin porcelain veneers.",
      before: "/images/smile_symmetry_before.png",
      after: "/images/smile_symmetry_after.png"
    },
    {
      id: "case-2",
      title: "Diastema Gap Closure",
      desc: "Closing prominent front tooth gaps to design a uniform, continuous smile arc.",
      before: "/images/diastema_before.png",
      after: "/images/diastema_after.png"
    },
    {
      id: "case-3",
      title: "Ceramic Edge Restoration",
      desc: "Restoring chipped and worn margins to natural length, shade, and vitality.",
      before: "/images/ceramic_before.png",
      after: "/images/ceramic_after.png"
    },
    {
      id: "case-4",
      title: "Full Arch Makeover",
      desc: "A complete aesthetic upgrade creating a bright, red-carpet-ready Hollywood smile.",
      before: "/images/fullarch_before.png",
      after: "/images/fullarch_after.png"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* ── 1. Header Banner Section ── */}
      <section className="relative w-full overflow-hidden bg-[#FFF8EE]">
        {/* Desktop / Laptop Banner (2046x768) */}
        <div className="hidden md:block relative w-full aspect-[2048/768] min-h-[360px]">
          <Image
            src="/images/banners/cosmetic-dentistry-pc.webp"
            alt="Cosmetic Dentistry Smile Design at DDS"
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
        </div>
        {/* Mobile Banner (1163x1353) */}
        <div className="block md:hidden relative w-full aspect-[1163/1353] min-h-[300px]">
          <Image
            src="/images/banners/cosmetic-dentistry-mob.webp"
            alt="Cosmetic Dentistry Smile Design at DDS"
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
          
          {/* Left Column: Image image 028.jpg */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative aspect-[4/3] w-full rounded-[24px] overflow-hidden shadow-lg border border-border-neutral bg-[#FFF8EE]"
          >
            <Image
              src="/images/service_cosmetic_main.jpg"
              alt="Cosmetic Dentistry consultation at DDS"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </motion.div>

          {/* Right Column: Text & CTA */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 flex flex-col space-y-6"
          >
            <div className="flex flex-col space-y-2">
              <span className="font-montserrat font-bold text-xs uppercase tracking-widest text-[#62826B]">
                SMILE MAKEVOERS
              </span>
              <h1 className="font-caudex font-bold text-3xl md:text-4xl text-primary leading-tight">
                Enhancing Your Smile with Art and Precision
              </h1>
            </div>

            <p className="font-instrument text-text-dark text-sm md:text-base leading-relaxed">
              We believe your smile is your best accessory. Our cosmetic dentistry services are designed to improve the appearance of your teeth, gums, and overall smile - boosting your confidence and helping you look your best.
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

      {/* ── 4. Common Dental Problems We Treat (Text Left, Image Right) ── */}
      <section className="py-20 bg-[#380920] text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Problems List */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col space-y-8"
          >
            <div className="flex flex-col space-y-2">
              <span className="font-montserrat font-bold text-xs uppercase tracking-widest text-[#FFF8EE]/80">
                AESTHETIC CONCERNS
              </span>
              <h2 className="font-caudex font-bold text-3xl md:text-4xl text-white leading-tight">
                Common Dental Problems We Treat
              </h2>
            </div>

            {/* List in 2 columns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5 w-full">
              {commonProblems.map((problem, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-white/80 flex-shrink-0" />
                  <span className="font-instrument text-sm text-white/90 leading-snug">
                    {problem}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Image cosmetic_common_problems.jpg */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative aspect-[4/3] w-full rounded-[24px] overflow-hidden shadow-lg border border-white/10 bg-[#FFF8EE]"
          >
            <Image
              src="/images/cosmetic_common_problems.jpg"
              alt="Common dental cosmetic issues"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </motion.div>

        </div>
      </section>

      {/* ── 5. What we offer in Cosmetic Dentistry? ── */}
      <section className="py-20 bg-[#FFF8EE] border-t border-b border-primary/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center space-y-4">
            <span className="font-montserrat font-bold text-xs uppercase tracking-widest text-primary">
              OUR SERVICE OFFERINGS
            </span>
            <h2 className="font-caudex font-bold text-3xl md:text-4xl text-primary leading-tight">
              What we offer in Cosmetic Dentistry?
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

      {/* ── 6. Before & After Interactive Sliders Section ── */}
      <section ref={ref} className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center space-y-4">
            <span className="font-montserrat font-bold text-xs uppercase tracking-widest text-[#62826B]">
              CLINICAL PORTFOLIO
            </span>
            <h2 className="font-caudex font-bold text-3xl md:text-4xl text-primary leading-tight">
              Cosmetic Dentistry Before &amp; After
            </h2>
            <div className="w-16 h-1 bg-[#62826B] rounded-full"></div>
          </div>

          {/* Grid of Sliders */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch">
            {beforeAfterSliders.map((caseItem, idx) => (
              <motion.div
                key={caseItem.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className="flex flex-col space-y-4 p-4 border border-border-neutral/30 rounded-[28px] bg-neutral-50 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                {/* Custom Interactive Slider Component */}
                <BeforeAfterSlider beforeSrc={caseItem.before} afterSrc={caseItem.after} altText={caseItem.title} />

                {/* Details text below the slider */}
                <div className="px-2 space-y-1">
                  <h3 className="font-caudex font-bold text-lg text-primary">
                    {caseItem.title}
                  </h3>
                  <p className="font-instrument text-xs text-text-muted leading-relaxed">
                    {caseItem.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ── 6B. Consultation Guidance & Cosmetic FAQs ── */}
      <section className="py-20 bg-[#FFF8EE]/50 border-t border-primary/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-14">
          <div className="max-w-4xl mx-auto bg-white rounded-2xl p-8 border border-border-neutral/40 shadow-sm space-y-3 text-center">
            <h2 className="font-caudex font-bold text-2xl md:text-3xl text-primary">
              Personalized Aesthetic Planning &amp; Enamel Preservation
            </h2>
            <p className="font-instrument text-sm md:text-base text-text-dark/85 leading-relaxed">
              Thoughtful cosmetic dentistry balances aesthetics with long-term tooth health. Following a thorough oral exam and intraoral scan, Dr. Priti Munde recommends conservative options—such as composite bonding, teeth whitening, clear aligners, or ceramic veneers—tailored to your natural facial features and oral condition.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10 space-y-3">
              <span className="font-montserrat font-bold text-xs uppercase tracking-widest text-[#62826B]">
                COMMON QUESTIONS
              </span>
              <h2 className="font-caudex font-bold text-3xl text-primary">
                Cosmetic Dentistry FAQs
              </h2>
            </div>
            <FAQAccordion items={cosmeticFaqs} className="w-full" />
          </div>
        </div>
      </section>

      <RelatedTreatments
        bgClass="bg-white"
        intro="Cosmetic smile goals often pair naturally with tooth alignment, gum contouring, or in-clinic whitening."
        items={[
          {
            title: "Invisalign Clear Aligners",
            description: "Align crowded or gapped teeth discreetly before or alongside aesthetic smile design.",
            href: "/services/invisalign",
          },
          {
            title: "Gum & Aesthetic Gum Care",
            description: "Laser gum depigmentation and gummy smile contouring for balanced tooth proportions.",
            href: "/services/gum-aesthetic-gum-care",
          },
          {
            title: "Additional Specialized Care",
            description: "Explore Zoom in-office teeth whitening and soft-tissue laser options.",
            href: "/services/additional-specialized-care",
          },
        ]}
      />

      {/* ── 7. CTA Section ── */}
      <CTABanner />

    </div>
  );
}