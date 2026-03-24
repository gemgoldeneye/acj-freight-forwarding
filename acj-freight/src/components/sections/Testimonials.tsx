"use client";

import { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import AnimateOnScroll from "@/components/shared/AnimateOnScroll";
import { TESTIMONIALS } from "@/lib/constants";

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const prev = () =>
    setActive((c) => (c === 0 ? TESTIMONIALS.length - 1 : c - 1));
  const next = () =>
    setActive((c) => (c === TESTIMONIALS.length - 1 ? 0 : c + 1));

  const testimonial = TESTIMONIALS[active];

  return (
    <section className="bg-white section-padding">
      <Container>
        <SectionHeading
          title="What Our Clients Say"
          subtitle="Trusted by businesses across the globe for reliable, transparent freight forwarding."
        />

        <AnimateOnScroll>
          <div className="max-w-3xl mx-auto">
            {/* Testimonial Card */}
            <div className="relative bg-offwhite rounded-2xl p-8 lg:p-12 text-center">
              {/* Decorative quote mark */}
              <span className="absolute top-4 left-8 text-[120px] font-serif leading-none text-gold/10 select-none pointer-events-none">
                &ldquo;
              </span>

              {/* Stars */}
              <div className="flex items-center justify-center gap-1 mb-6">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="text-gold fill-gold"
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="relative z-10 text-lg lg:text-xl text-charcoal leading-relaxed font-medium mb-8">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div>
                <p className="font-semibold text-charcoal">
                  {testimonial.author}
                </p>
                <p className="text-sm text-warm">
                  {testimonial.role}, {testimonial.company}
                </p>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-light flex items-center justify-center text-warm hover:text-gold hover:border-gold transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={18} />
              </button>

              <div className="flex items-center gap-2">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      i === active
                        ? "bg-gold w-7"
                        : "bg-light hover:bg-medium"
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="w-10 h-10 rounded-full border border-light flex items-center justify-center text-warm hover:text-gold hover:border-gold transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </AnimateOnScroll>
      </Container>
    </section>
  );
}
