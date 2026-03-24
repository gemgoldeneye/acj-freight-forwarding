"use client";

import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import AnimateOnScroll from "@/components/shared/AnimateOnScroll";
import { PROCESS_STEPS } from "@/lib/constants";

export default function ProcessFlow() {
  return (
    <section className="bg-offwhite section-padding">
      <Container>
        <SectionHeading
          title="How It Works"
          subtitle="Your shipment in 5 simple steps — from inquiry to delivery."
        />

        {/* Desktop: Horizontal flow */}
        <div className="hidden lg:block">
          <div className="relative flex items-start justify-between max-w-4xl mx-auto">
            {/* Connecting line */}
            <div className="absolute top-7 left-[10%] right-[10%] h-[2px] bg-light">
              <div className="h-full bg-gold/30 w-full" />
            </div>

            {PROCESS_STEPS.map((step, i) => (
              <AnimateOnScroll key={step.step} delay={i * 0.15}>
                <div className="relative flex flex-col items-center text-center w-44">
                  {/* Step number circle */}
                  <div className="relative z-10 w-14 h-14 rounded-full gold-gradient flex items-center justify-center text-white font-serif font-bold text-xl shadow-gold mb-5">
                    {step.step}
                  </div>
                  <h4 className="font-semibold text-charcoal text-sm mb-2">
                    {step.title}
                  </h4>
                  <p className="text-xs text-warm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>

        {/* Mobile: Vertical flow */}
        <div className="lg:hidden space-y-0">
          {PROCESS_STEPS.map((step, i) => (
            <AnimateOnScroll key={step.step} delay={i * 0.1}>
              <div className="flex gap-5">
                {/* Left: number + line */}
                <div className="flex flex-col items-center">
                  <div className="w-11 h-11 rounded-full gold-gradient flex items-center justify-center text-white font-serif font-bold text-lg shadow-sm shrink-0">
                    {step.step}
                  </div>
                  {i < PROCESS_STEPS.length - 1 && (
                    <div className="w-[2px] flex-1 bg-gold/20 my-2" />
                  )}
                </div>
                {/* Right: content */}
                <div className="pb-8">
                  <h4 className="font-semibold text-charcoal mb-1">
                    {step.title}
                  </h4>
                  <p className="text-sm text-warm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
