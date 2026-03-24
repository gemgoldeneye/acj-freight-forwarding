import type { Metadata } from "next";
import {
  Ship, Plane, FileCheck, PackageCheck,
  Truck, Warehouse, ShieldCheck, FileText,
  ArrowRight, Check,
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/shared/Container";
import AnimateOnScroll from "@/components/shared/AnimateOnScroll";
import SectionHeading from "@/components/shared/SectionHeading";
import Button from "@/components/ui/Button";
import CTABanner from "@/components/sections/CTABanner";
import { SERVICES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore ACJ Freight Forwarding's comprehensive services: sea freight, air freight, customs clearance, door-to-door delivery, warehousing, insurance, and documentation.",
};

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string; strokeWidth?: number }>> = {
  Ship, Plane, FileCheck, PackageCheck, Truck, Warehouse, ShieldCheck, FileText,
};

const serviceDetails = [
  {
    id: "sea-freight",
    icon: "Ship",
    title: "Sea Freight",
    description: "Our sea freight services cover major global shipping routes, offering both Full Container Load (FCL) and Less-than-Container Load (LCL) options. We work with leading carriers to provide competitive rates and reliable transit times for your ocean cargo.",
    benefits: ["FCL and LCL options", "Major global routes", "Competitive carrier rates", "Container tracking", "Consolidation services"],
  },
  {
    id: "air-freight",
    icon: "Plane",
    title: "Air Freight",
    description: "When time is critical, our air freight services deliver. We offer express and standard air cargo options through trusted airline partners, with door-to-airport and airport-to-airport service for shipments that need to arrive fast.",
    benefits: ["Express and standard options", "Global airline partners", "Door-to-airport service", "Dangerous goods handling", "Time-critical solutions"],
  },
  {
    id: "customs",
    icon: "FileCheck",
    title: "Customs Assistance",
    description: "Navigate customs clearance with confidence. Our experienced customs team handles all documentation, compliance requirements, tariff classification, and regulatory matters to ensure your goods clear without delays.",
    benefits: ["Full compliance management", "Tariff classification", "Duty calculations", "Regulatory guidance", "Inspection coordination"],
  },
  {
    id: "import-handling",
    icon: "PackageCheck",
    title: "Import Handling",
    description: "End-to-end import management that takes the complexity out of international sourcing. We coordinate with your suppliers, manage shipping logistics, handle customs, and deliver to your door — so you can focus on your business.",
    benefits: ["Supplier coordination", "Shipping management", "Customs clearance", "Last-mile delivery", "Import compliance"],
  },
  {
    id: "door-to-door",
    icon: "Truck",
    title: "Door-to-Door Delivery",
    description: "Complete logistics from your supplier's location to your warehouse or premises. We handle every stage — collection, international transit, customs clearance, and final-mile delivery — as one seamless service.",
    benefits: ["Single point of contact", "Origin pickup", "International transit", "Customs clearance", "Final-mile delivery"],
  },
  {
    id: "warehousing",
    icon: "Warehouse",
    title: "Warehousing & Consolidation",
    description: "Secure storage and cargo consolidation at strategic locations. Ideal for businesses that need to stage inventory, consolidate multiple shipments, or manage seasonal import volumes efficiently.",
    benefits: ["Secure storage facilities", "Cargo consolidation", "Inventory management", "Pick and pack services", "Strategic locations"],
  },
  {
    id: "insurance",
    icon: "ShieldCheck",
    title: "Cargo Insurance",
    description: "Protect your investment with comprehensive cargo insurance. We help you select the right coverage for your cargo type and value, giving you peace of mind from origin to destination.",
    benefits: ["All-risk coverage options", "Marine cargo insurance", "Claims assistance", "Competitive premiums", "Tailored to cargo type"],
  },
  {
    id: "documentation",
    icon: "FileText",
    title: "Documentation Support",
    description: "Professional handling of all trade documentation — from bills of lading and commercial invoices to packing lists, certificates of origin, and special permits. We ensure every document is accurate and timely.",
    benefits: ["Bills of lading", "Commercial invoices", "Packing lists", "Certificates of origin", "Permit applications"],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Our Services"
        subtitle="Comprehensive freight solutions designed around your business needs."
      />

      {/* Service Overview Grid */}
      <section className="bg-offwhite section-padding">
        <Container>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {SERVICES.map((service, i) => {
              const Icon = iconMap[service.icon];
              return (
                <AnimateOnScroll key={service.title} delay={i * 0.05}>
                  <a
                    href={`#${serviceDetails[i].id}`}
                    className="group bg-white border border-light rounded-xl p-6 text-center hover:border-gold/30 hover:shadow-md transition-all duration-300"
                  >
                    <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-gold/20 transition-colors">
                      {Icon && <Icon size={22} className="text-gold" strokeWidth={1.5} />}
                    </div>
                    <h3 className="font-semibold text-charcoal text-sm">{service.title}</h3>
                  </a>
                </AnimateOnScroll>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Detailed Service Sections */}
      {serviceDetails.map((service, i) => {
        const Icon = iconMap[service.icon];
        const isEven = i % 2 === 0;
        return (
          <section
            key={service.id}
            id={service.id}
            className={`${isEven ? "bg-white" : "bg-offwhite"} section-padding scroll-mt-20`}
          >
            <Container>
              <div className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${!isEven ? "lg:[direction:rtl]" : ""}`}>
                {/* Visual side */}
                <AnimateOnScroll direction={isEven ? "left" : "right"}>
                  <div className={`aspect-[4/3] rounded-2xl bg-cream flex items-center justify-center ${!isEven ? "lg:[direction:ltr]" : ""}`}>
                    <div className="text-center">
                      {Icon && <Icon size={56} className="text-gold/40 mx-auto mb-3" strokeWidth={1} />}
                      <p className="text-medium text-sm font-medium">{service.title}</p>
                    </div>
                  </div>
                </AnimateOnScroll>

                {/* Content side */}
                <AnimateOnScroll direction={isEven ? "right" : "left"}>
                  <div className={!isEven ? "lg:[direction:ltr]" : ""}>
                    <div className="flex items-center gap-3 mb-4">
                      {Icon && (
                        <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                          <Icon size={20} className="text-gold" strokeWidth={1.5} />
                        </div>
                      )}
                      <h2 className="font-serif text-2xl lg:text-3xl font-bold text-charcoal">
                        {service.title}
                      </h2>
                    </div>
                    <p className="text-warm leading-relaxed mb-6">
                      {service.description}
                    </p>
                    <ul className="space-y-3 mb-8">
                      {service.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-center gap-3">
                          <Check size={16} className="text-gold shrink-0" />
                          <span className="text-sm text-charcoal">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                    <Button href="/book">
                      Get a Quote <ArrowRight size={16} />
                    </Button>
                  </div>
                </AnimateOnScroll>
              </div>
            </Container>
          </section>
        );
      })}

      <CTABanner
        title="Need a Custom Solution?"
        subtitle="Every shipment is unique. Let's build the right logistics plan for your business."
      />
    </>
  );
}
