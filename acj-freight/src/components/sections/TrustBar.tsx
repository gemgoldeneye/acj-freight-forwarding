"use client";

import Container from "@/components/shared/Container";
import CounterAnimation from "@/components/shared/CounterAnimation";
import AnimateOnScroll from "@/components/shared/AnimateOnScroll";
import { TRUST_METRICS } from "@/lib/constants";
import {
  Clock,
  Ship,
  Globe,
  Headphones,
  FileCheck,
  ShieldCheck,
} from "lucide-react";

const icons = [Clock, Ship, Globe, Headphones, FileCheck, ShieldCheck];

export default function TrustBar() {
  return (
    <section className="bg-offwhite border-y border-light">
      <Container className="py-16 lg:py-20">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-4">
          {TRUST_METRICS.map((metric, i) => {
            const Icon = icons[i];
            return (
              <AnimateOnScroll key={metric.label} delay={i * 0.1}>
                <div className="text-center">
                  <Icon
                    size={28}
                    className="mx-auto mb-3 text-gold"
                    strokeWidth={1.5}
                  />
                  <CounterAnimation
                    value={metric.value}
                    className="block text-2xl lg:text-3xl font-bold text-charcoal font-serif"
                  />
                  <span className="text-sm text-warm mt-1 block">
                    {metric.label}
                  </span>
                </div>
              </AnimateOnScroll>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
