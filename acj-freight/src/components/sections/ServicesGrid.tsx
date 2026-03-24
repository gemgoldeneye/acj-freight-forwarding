"use client";

import Link from "next/link";
import {
  Ship,
  Plane,
  FileCheck,
  PackageCheck,
  Truck,
  Warehouse,
  ShieldCheck,
  FileText,
  ArrowRight,
} from "lucide-react";
import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import AnimateOnScroll from "@/components/shared/AnimateOnScroll";
import { SERVICES } from "@/lib/constants";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string; strokeWidth?: number }>> = {
  Ship,
  Plane,
  FileCheck,
  PackageCheck,
  Truck,
  Warehouse,
  ShieldCheck,
  FileText,
};

export default function ServicesGrid() {
  return (
    <section className="bg-offwhite section-padding">
      <Container>
        <SectionHeading
          title="What We Offer"
          subtitle="Comprehensive freight solutions tailored to your business needs — from port to doorstep."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, i) => {
            const Icon = iconMap[service.icon];
            return (
              <AnimateOnScroll key={service.title} delay={i * 0.08}>
                <Link href={service.href} className="group block h-full">
                  <div className="bg-white border border-light rounded-xl p-7 h-full transition-all duration-300 border-t-[3px] border-t-transparent hover:border-t-gold hover:shadow-lg hover:-translate-y-1">
                    <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center mb-5 group-hover:bg-gold/20 transition-colors">
                      {Icon && (
                        <Icon
                          size={24}
                          className="text-gold"
                          strokeWidth={1.5}
                        />
                      )}
                    </div>
                    <h3 className="font-semibold text-charcoal text-lg mb-2.5">
                      {service.title}
                    </h3>
                    <p className="text-sm text-warm leading-relaxed mb-4">
                      {service.description}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-gold group-hover:gap-2.5 transition-all">
                      Learn More <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              </AnimateOnScroll>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
