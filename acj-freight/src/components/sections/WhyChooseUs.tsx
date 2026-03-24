"use client";

import { Check } from "lucide-react";
import Container from "@/components/shared/Container";
import AnimateOnScroll from "@/components/shared/AnimateOnScroll";
import Button from "@/components/ui/Button";

const reasons = [
  {
    title: "Proven Reliability",
    description: "Consistent, on-time delivery you can count on — shipment after shipment.",
  },
  {
    title: "Full Transparency",
    description: "Real-time tracking and clear pricing with no hidden fees or surprises.",
  },
  {
    title: "Expert Professionalism",
    description: "A dedicated team with deep industry knowledge handling every detail.",
  },
  {
    title: "Rapid Responsiveness",
    description: "24/7 support and fast turnaround on quotes, questions, and updates.",
  },
  {
    title: "Cargo Security",
    description: "Your shipments are protected at every stage — from collection to delivery.",
  },
  {
    title: "Industry Experience",
    description: "Over a decade of freight forwarding expertise across 15+ countries.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white section-padding">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — Visual */}
          <AnimateOnScroll direction="left">
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl bg-cream overflow-hidden">
                {/* Premium abstract visual */}
                <div
                  className="w-full h-full"
                  style={{
                    background:
                      "linear-gradient(135deg, #F5F0EB 0%, #E8E4E0 50%, #F5F0EB 100%)",
                  }}
                >
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-24 h-24 rounded-full gold-gradient mx-auto mb-4 flex items-center justify-center shadow-lg">
                        <span className="font-serif font-bold text-white text-3xl">
                          ACJ
                        </span>
                      </div>
                      <p className="text-medium text-sm font-medium tracking-wide uppercase">
                        Trusted Since 2014
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Decorative accent */}
              <div className="absolute -bottom-4 -right-4 w-32 h-32 border-2 border-gold/20 rounded-2xl -z-10" />
            </div>
          </AnimateOnScroll>

          {/* Right — Content */}
          <AnimateOnScroll direction="right">
            <div>
              <h2 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal mb-4">
                Why Businesses Trust ACJ
              </h2>
              <p className="text-warm text-lg leading-relaxed mb-8">
                We go beyond standard freight forwarding to deliver a service
                experience that is reliable, transparent, and genuinely
                premium.
              </p>
              <div className="space-y-5 mb-10">
                {reasons.map((reason) => (
                  <div key={reason.title} className="flex gap-4">
                    <div className="shrink-0 w-7 h-7 rounded-full bg-gold/10 flex items-center justify-center mt-0.5">
                      <Check size={14} className="text-gold" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-charcoal mb-0.5">
                        {reason.title}
                      </h4>
                      <p className="text-sm text-warm leading-relaxed">
                        {reason.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <Button href="/why-choose-us">Learn More About ACJ</Button>
            </div>
          </AnimateOnScroll>
        </div>
      </Container>
    </section>
  );
}
