import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export interface RelatedTreatmentItem {
  title: string;
  description: string;
  href: string;
}

interface RelatedTreatmentsProps {
  heading?: string;
  intro?: string;
  items: RelatedTreatmentItem[];
  bgClass?: string;
}

/** Displays contextual internal links to complementary dental specialty pages. */
export default function RelatedTreatments({
  heading = "Related Dental Treatments",
  intro,
  items,
  bgClass = "bg-[#FFF8EE]/50",
}: RelatedTreatmentsProps) {
  return (
    <section className={`py-14 border-t border-primary/5 ${bgClass}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-3xl mb-8 space-y-2">
          <span className="font-montserrat font-bold text-xs uppercase tracking-widest text-[#62826B]">
            EXPLORE MORE CARE OPTIONS
          </span>
          <h2 className="font-caudex font-bold text-2xl md:text-3xl text-primary">
            {heading}
          </h2>
          {intro && (
            <p className="font-instrument text-sm text-text-dark/80 leading-relaxed">
              {intro}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="bg-white rounded-2xl p-6 border border-border-neutral/40 shadow-sm hover:shadow-md hover:border-[#62826B]/40 transition-all duration-200 flex flex-col justify-between group"
            >
              <div className="space-y-2">
                <h3 className="font-caudex font-bold text-lg text-primary group-hover:text-[#62826B] transition-colors">
                  {item.title}
                </h3>
                <p className="font-instrument text-sm text-text-dark/80 leading-relaxed">
                  {item.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 font-instrument text-xs font-bold text-[#62826B] group-hover:text-primary mt-4">
                Learn more <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
