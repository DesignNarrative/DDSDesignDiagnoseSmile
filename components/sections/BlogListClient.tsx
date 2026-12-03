"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarDays, ArrowRight } from "lucide-react";
import CTABanner from "@/components/sections/CTABanner";
import ContactInfoBar from "@/components/sections/ContactInfoBar";

interface BlogListClientProps {
  initialBlogs: any[];
}

export default function BlogListClient({ initialBlogs }: BlogListClientProps) {
  const [visibleCount, setVisibleCount] = useState(3);

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* ── 1. Header Banner Section ── */}
      <section className="relative w-full h-[40vh] sm:h-[60vh] md:h-[80vh] lg:h-[85vh] min-h-[250px] sm:min-h-[450px] md:min-h-[600px] overflow-hidden flex items-center bg-[#FFF8EE]">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/banner 15.jpg"
            alt="DDS Blog Banner"
            fill
            className="object-cover object-center"
            priority
          />
        </div>
      </section>

      {/* ── 2. Contact Info Bar ── */}
      <ContactInfoBar />

      {/* ── 3. Blog Grid Section (Entire Card Clickable) ── */}
      <section className="py-20 bg-[#FFF8EE]/30">
        <div className="max-w-7xl mx-auto px-6">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-12 flex flex-col items-center space-y-4">
            <span className="font-montserrat font-bold text-xs uppercase tracking-widest text-primary">
              ARTICLES & GUIDES
            </span>
            <h1 className="font-caudex font-bold text-3xl md:text-4xl text-primary leading-tight">
              Dental Health &amp; Wellness Blog
            </h1>
            <div className="w-16 h-1 bg-primary rounded-full"></div>
            <p className="font-instrument text-sm md:text-base text-text-dark/85 leading-relaxed pt-2">
              Welcome to the DDS Dental Clinic education hub, curated by Dr. Priti Munde and our clinical team in Model Colony, Pune. Here we share practical, easy-to-understand guides on everyday oral hygiene, preventive dental check-ups, gum care, orthodontic options, restorative treatments, and maintaining long-term dental wellness for every stage of life.
            </p>
            <p className="font-instrument text-xs md:text-sm text-text-muted leading-relaxed">
              Topics covered include routine preventive care, children&rsquo;s dentistry, microscope-assisted root canal therapy, cosmetic smile design, and dental implants. Browse our published articles below or{" "}
              <Link href="/services" className="text-[#62826B] font-semibold hover:underline">
                explore our clinical treatments
              </Link>{" "}
              for detailed service information.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {initialBlogs.slice(0, visibleCount).map((post, i) => (
              <motion.div
                key={post.id || post.slug}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-[24px] border border-border-neutral/30 shadow-sm overflow-hidden flex flex-col hover:shadow-md hover:border-primary/10 transition-all duration-300 group"
              >
                <Link href={`/blog/${post.slug}`} className="flex flex-col h-full flex-grow">
                  
                  {/* Blog Image */}
                  <div className="relative h-[220px] w-full overflow-hidden bg-card-bg flex-shrink-0">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </div>

                  {/* Blog Content */}
                  <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                    <div className="flex flex-col space-y-3">
                      {/* Date */}
                      <div className="flex items-center space-x-2 text-text-dark/50 font-instrument text-xs">
                        <CalendarDays className="w-4 h-4 text-[#62826B]" />
                        <span>Posted on: {post.date}</span>
                      </div>
                      {/* Title */}
                      <h2 className="font-caudex font-bold text-lg text-primary leading-tight group-hover:text-[#62826B] transition-colors">
                        {post.title}
                      </h2>
                      {/* Excerpt */}
                      <p className="font-instrument text-sm text-text-dark/80 leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>

                    {/* Read More Link (Inline decoration matches overall layout) */}
                    <div className="inline-flex items-center space-x-2 font-instrument font-bold text-sm text-[#62826B] group-hover:text-primary transition-colors pt-2">
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>

                </Link>
              </motion.div>
            ))}
          </div>

          {/* Load More Button */}
          {visibleCount < initialBlogs.length && (
            <div className="text-center pt-12">
              <button
                onClick={() => setVisibleCount((prev) => prev + 3)}
                className="font-instrument text-xs font-bold border border-[#380920] text-[#380920] hover:bg-[#380920] hover:text-white px-8 py-2.5 rounded-[12px] transition-all duration-300 hover:scale-[1.02]"
              >
                Load More...
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── 4. CTA Section ── */}
      <CTABanner />

    </div>
  );
}
