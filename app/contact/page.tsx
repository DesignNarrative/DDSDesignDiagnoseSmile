"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, MapPin, Phone, Mail, Send } from "lucide-react";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }).trim(),
  email: z.string().email({ message: "Please enter a valid email address." }).trim(),
  phone: z.string().min(10, { message: "Phone number must be at least 10 digits." }).trim(),
  message: z.string().min(5, { message: "Message must be at least 5 characters." }).trim(),
});

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    // Clear field-specific error as user types
    if (errors[e.target.name]) {
      setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = contactSchema.safeParse(formState);
    if (!result.success) {
      const fieldErrors: { [key: string]: string } = {};
      result.error.issues.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0] as string] = err.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    // 1. Dispatch form submission to dr.pritimunde@gmail.com
    try {
      fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "contact",
          name: formState.name,
          email: formState.email,
          phone: formState.phone,
          message: formState.message,
        }),
      }).catch((err) => console.error("Error dispatching email:", err));
    } catch (err) {
      console.error("Error dispatching email:", err);
    }

    // 2. Open WhatsApp chat
    const messageText = `Hello DDS Dental Clinic, I would like to get in touch. Here are my details:
Name: ${formState.name}
Email: ${formState.email}
Phone: ${formState.phone}
Message: ${formState.message}`;

    const encodedText = encodeURIComponent(messageText);
    const whatsappUrl = `https://wa.me/919673004407?text=${encodedText}`;

    window.open(whatsappUrl, "_blank");
    setSubmitted(true);
  };

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* ── 1. Header Banner Section ── */}
      <section className="relative w-full overflow-hidden bg-[#FFF8EE]">
        {/* Desktop / Laptop Banner (2048x768) */}
        <div className="hidden md:block relative w-full aspect-[2048/768] min-h-[360px]">
          <Image
            src="/images/banners/contact-luxury-pc.webp"
            alt="Luxury Dental Clinic Contact Reception"
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
        </div>
        {/* Mobile Banner (1162x1353) */}
        <div className="block md:hidden relative w-full aspect-[1163/1353] min-h-[300px]">
          <Image
            src="/images/banners/contact-modern-mob.webp"
            alt="Modern Dental Clinic Contact Reception"
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
        </div>
      </section>

      {/* ── 2. Info & Form Section ── */}
      <section className="py-20 bg-[#FFF8EE] border-t border-primary/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Info & Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-8"
          >
            <div className="space-y-4">
              <h1 className="font-caudex font-bold text-2xl md:text-3xl text-primary leading-tight">
                We are always ready to help <br />you and answer your questions.
              </h1>
              <p className="font-instrument text-sm text-text-dark/85 leading-relaxed">
                Whether you have a question about general dental check-ups, cosmetic dentistry, root canal care, Invisalign, or dental implants, our clinic team in Model Colony, Shivajinagar, Pune is here to assist you. Reach us directly by phone, email, WhatsApp, or by submitting the inquiry form alongside your preferred message.
              </p>
            </div>

            {/* Icons Grid (4 Cards) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              
              {/* Card 1: We're Open */}
              <div className="flex items-start space-x-4">
                <div className="bg-[#62826B]/15 text-[#62826B] p-3 rounded-full flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-caudex font-bold text-base text-primary">We're Open</h4>
                  <p className="font-instrument text-xs text-text-dark/85">
                    Monday - Saturday 10am - 7 pm
                  </p>
                </div>
              </div>

              {/* Card 2: Clinic Location */}
              <div className="flex items-start space-x-4">
                <div className="bg-[#62826B]/15 text-[#62826B] p-3 rounded-full flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-caudex font-bold text-base text-primary">Clinic Location</h4>
                  <p className="font-instrument text-xs text-text-dark/85">
                    First Floor, Eden Hall, Model Colony, Shivajinagar, Pune – 411016
                  </p>
                </div>
              </div>

              {/* Card 3: Call Us Directly */}
              <div className="flex items-start space-x-4">
                <div className="bg-[#62826B]/15 text-[#62826B] p-3 rounded-full flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-caudex font-bold text-base text-primary">Call Us Directly</h4>
                  <a
                    href="tel:+919673004407"
                    className="block font-instrument text-xs text-text-dark/85 hover:text-[#62826B] transition-colors"
                  >
                    +91 96730 04407
                  </a>
                </div>
              </div>

              {/* Card 4: Send a Message */}
              <div className="flex items-start space-x-4">
                <div className="bg-[#62826B]/15 text-[#62826B] p-3 rounded-full flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-caudex font-bold text-base text-primary">Send a Message</h4>
                  <a
                    href="mailto:dr.pritimunde@gmail.com"
                    className="block font-instrument text-xs text-text-dark/85 hover:text-[#62826B] transition-colors"
                  >
                    dr.pritimunde@gmail.com
                  </a>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-6 bg-[#FFF8EE]/40 border border-border-neutral/30 rounded-3xl p-8 md:p-10 shadow-sm"
          >
            <h3 className="font-caudex font-bold text-2xl text-primary mb-6">
              Get in Touch
            </h3>

            {submitted ? (
              <div className="flex flex-col items-center justify-center space-y-4 py-16 text-center">
                <div className="w-16 h-16 bg-[#62826B]/10 rounded-full flex items-center justify-center text-[#62826B]">
                  <Send className="w-8 h-8" />
                </div>
                <h4 className="font-caudex font-bold text-xl text-primary">
                  Message Sent!
                </h4>
                <p className="font-instrument text-sm text-text-dark/80">
                  Thank you for reaching out. We will contact you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Name */}
                <div>
                  <input
                    name="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={handleChange}
                    placeholder="Your Name*"
                    className="w-full font-instrument text-sm text-text-dark border border-border-neutral/20 rounded-xl px-5 py-4 outline-none focus:border-[#62826B] transition-colors bg-white placeholder-text-dark/45 shadow-sm"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-xs mt-1 font-instrument pl-2">{errors.name}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <input
                    name="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="Your Email*"
                    className="w-full font-instrument text-sm text-text-dark border border-border-neutral/20 rounded-xl px-5 py-4 outline-none focus:border-[#62826B] transition-colors bg-white placeholder-text-dark/45 shadow-sm"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-1 font-instrument pl-2">{errors.email}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <input
                    name="phone"
                    type="tel"
                    required
                    value={formState.phone}
                    onChange={handleChange}
                    placeholder="Your Phone*"
                    className="w-full font-instrument text-sm text-text-dark border border-border-neutral/20 rounded-xl px-5 py-4 outline-none focus:border-[#62826B] transition-colors bg-white placeholder-text-dark/45 shadow-sm"
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-xs mt-1 font-instrument pl-2">{errors.phone}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={handleChange}
                    placeholder="Your Message*"
                    className="w-full font-instrument text-sm text-text-dark border border-border-neutral/20 rounded-xl px-5 py-4 outline-none focus:border-[#62826B] transition-colors bg-white resize-none placeholder-text-dark/45 shadow-sm"
                  />
                  {errors.message && (
                    <p className="text-red-500 text-xs mt-1 font-instrument pl-2">{errors.message}</p>
                  )}
                </div>

                {/* Submit button in deep plum brand color */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="bg-[#380920] hover:bg-[#380920]/90 text-white font-instrument text-sm font-semibold px-8 py-3 rounded-xl transition-all duration-200 shadow-md hover:scale-[1.02] flex items-center justify-center"
                  >
                    Send Message
                  </button>
                </div>

              </form>
            )}
          </motion.div>

        </div>

        {/* Helpful Visiting & Enquiry Information */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-border-neutral/30 shadow-sm">
            <h2 className="font-caudex font-bold text-lg text-primary mb-2">
              Treatment &amp; Consultation Enquiries
            </h2>
            <p className="font-instrument text-sm text-text-dark/80 leading-relaxed">
              Submitting the contact form sends your enquiry to our clinic desk and opens WhatsApp so you can discuss general dentistry, cosmetic veneers, implants, braces, or pediatric visits directly.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-border-neutral/30 shadow-sm">
            <h2 className="font-caudex font-bold text-lg text-primary mb-2">
              Scheduling an Appointment
            </h2>
            <p className="font-instrument text-sm text-text-dark/80 leading-relaxed">
              Ready to select a specific service and time slot? Use our online{" "}
              <Link href="/book" className="text-[#62826B] font-semibold hover:underline">
                appointment booking form
              </Link>{" "}
              or call +91 96730 04407 during clinic hours (Monday to Saturday, 10am to 7pm).
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-border-neutral/30 shadow-sm">
            <h2 className="font-caudex font-bold text-lg text-primary mb-2">
              Visiting Our Model Colony Clinic
            </h2>
            <p className="font-instrument text-sm text-text-dark/80 leading-relaxed">
              DDS Dental Clinic is situated on the First Floor, Eden Hall in Model Colony, Shivajinagar, Pune – 411016. Use the interactive Google Map below for step-by-step navigation to the studio.
            </p>
          </div>
        </div>
      </section>

      {/* ── 4. Google Maps Location Section ── */}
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
