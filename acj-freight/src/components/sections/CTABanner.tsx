"use client";

import { ArrowRight } from "lucide-react";
import Container from "@/components/shared/Container";
import Button from "@/components/ui/Button";
import AnimateOnScroll from "@/components/shared/AnimateOnScroll";

interface CTABannerProps {
  title?: string;
  subtitle?: string;
  primaryCTA?: { label: string; href: string };
  secondaryCTA?: { label: string; href: string };
}

export default function CTABanner({
  title = "Ready to Ship with Confidence?",
  subtitle = "Let ACJ Freight Forwarding handle your next shipment with precision and care.",
  primaryCTA = { label: "Book Your Shipment", href: "/book" },
  secondaryCTA = { label: "Get a Quote", href: "/rates" },
}: CTABannerProps) {
  return (
    <section className="relative bg-charcoal overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(201,168,76,1) 0%, transparent 70%)",
          }}
        />
      </div>
      {/* Gold accent line */}
      <div className="h-[3px] gold-gradient" />

      <Container className="relative py-16 lg:py-20 text-center">
        <AnimateOnScroll>
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-white mb-4">
            {title}
          </h2>
          <p className="text-lg text-white/60 max-w-xl mx-auto mb-8">
            {subtitle}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button href={primaryCTA.href} size="lg">
              {primaryCTA.label} <ArrowRight size={18} />
            </Button>
            <Button href={secondaryCTA.href} variant="dark" size="lg">
              {secondaryCTA.label}
            </Button>
          </div>
        </AnimateOnScroll>
      </Container>
    </section>
  );
}
