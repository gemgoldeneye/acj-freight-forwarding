import type { Metadata } from "next";
import {
  ShieldCheck, Eye, Award, Headphones,
  Lock, Clock, Check, ArrowRight,
  Package, FileCheck, Truck, Globe,
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import AnimateOnScroll from "@/components/shared/AnimateOnScroll";
import Button from "@/components/ui/Button";
import CTABanner from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Why Choose Us",
  description:
    "Discover why businesses trust ACJ Freight Forwarding — reliability, transparency, cargo security, and premium service at every step.",
};

const differentiators = [
  {
    icon: ShieldCheck,
    title: "Proven Reliability",
    description: "We deliver on our promises — every single time. Our track record of consistent, on-time delivery gives you the confidence to plan your business around our service.",
  },
  {
    icon: Eye,
    title: "Full Transparency",
    description: "No hidden fees, no vague updates. From the moment you book, you get real-time tracking, clear pricing breakdowns, and proactive communication at every stage.",
  },
  {
    icon: Award,
    title: "Expert Professionalism",
    description: "Our team brings years of industry expertise to every shipment. Customs regulations, documentation requirements, route optimization — we know the details that matter.",
  },
  {
    icon: Headphones,
    title: "Rapid Responsiveness",
    description: "Questions answered within hours, not days. Our dedicated support team is available via phone, email, and WhatsApp to keep you informed and in control.",
  },
  {
    icon: Lock,
    title: "Cargo Security",
    description: "Your shipment is protected at every stage — from proper packaging and secure handling to comprehensive insurance options and monitored transit.",
  },
  {
    icon: Clock,
    title: "Industry Experience",
    description: "Over a decade of freight forwarding across 15+ countries. We've seen every scenario and built the processes to handle them efficiently.",
  },
];

const cargoCareItems = [
  {
    icon: Package,
    title: "Professional Packaging Assessment",
    description: "We evaluate your cargo's packaging requirements and provide guidance to ensure it's protected for the journey.",
  },
  {
    icon: FileCheck,
    title: "Accurate Documentation",
    description: "Every document is meticulously prepared and verified — reducing the risk of customs delays or compliance issues.",
  },
  {
    icon: Truck,
    title: "Careful Handling",
    description: "From collection to delivery, your cargo is handled with care by trained professionals using appropriate equipment.",
  },
  {
    icon: Globe,
    title: "Trusted Carrier Network",
    description: "We partner with established, reliable carriers who share our commitment to quality and cargo safety.",
  },
];

const comparison = [
  { feature: "Transparent, itemized pricing", acj: true, typical: false },
  { feature: "Dedicated account support", acj: true, typical: false },
  { feature: "Real-time shipment tracking", acj: true, typical: false },
  { feature: "Proactive status updates", acj: true, typical: false },
  { feature: "Full customs documentation", acj: true, typical: true },
  { feature: "Cargo insurance assistance", acj: true, typical: false },
  { feature: "24/7 WhatsApp support", acj: true, typical: false },
  { feature: "Online booking & payments", acj: true, typical: false },
  { feature: "Door-to-door delivery", acj: true, typical: true },
  { feature: "Premium client experience", acj: true, typical: false },
];

export default function WhyChooseUsPage() {
  return (
    <>
      <PageHero
        title="Why Choose ACJ Freight Forwarding"
        subtitle="Discover the ACJ difference — premium freight forwarding built on trust, transparency, and care."
      />

      {/* Value Propositions */}
      <section className="bg-white section-padding">
        <Container>
          <SectionHeading
            title="The ACJ Advantage"
            subtitle="Six reasons businesses choose — and stay with — ACJ."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {differentiators.map((item, i) => {
              const Icon = item.icon;
              return (
                <AnimateOnScroll key={item.title} delay={i * 0.08}>
                  <div className="bg-offwhite rounded-xl p-7 h-full border border-transparent hover:border-gold/20 transition-all duration-300">
                    <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center mb-5">
                      <Icon size={22} className="text-gold" strokeWidth={1.5} />
                    </div>
                    <h3 className="font-semibold text-charcoal text-lg mb-2">{item.title}</h3>
                    <p className="text-sm text-warm leading-relaxed">{item.description}</p>
                  </div>
                </AnimateOnScroll>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Cargo Care */}
      <section className="bg-offwhite section-padding">
        <Container>
          <SectionHeading
            title="How We Care for Your Cargo"
            subtitle="Every shipment is handled with precision, from packaging assessment to final delivery."
          />
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {cargoCareItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <AnimateOnScroll key={item.title} delay={i * 0.1}>
                  <div className="flex gap-5 bg-white rounded-xl border border-light p-6">
                    <div className="w-11 h-11 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                      <Icon size={20} className="text-gold" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-charcoal mb-1">{item.title}</h4>
                      <p className="text-sm text-warm leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </AnimateOnScroll>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Comparison Table */}
      <section className="bg-white section-padding">
        <Container>
          <SectionHeading
            title="ACJ vs. Typical Forwarders"
            subtitle="See the difference a premium freight partner makes."
          />
          <AnimateOnScroll>
            <div className="max-w-2xl mx-auto bg-offwhite rounded-2xl border border-light overflow-hidden">
              <div className="grid grid-cols-3 gap-4 px-6 py-4 bg-charcoal text-white text-sm font-semibold">
                <span>Feature</span>
                <span className="text-center text-gold">ACJ</span>
                <span className="text-center">Typical</span>
              </div>
              {comparison.map((row, i) => (
                <div
                  key={row.feature}
                  className={`grid grid-cols-3 gap-4 px-6 py-3.5 text-sm ${
                    i % 2 === 0 ? "bg-offwhite" : "bg-white"
                  } border-b border-light last:border-b-0`}
                >
                  <span className="text-charcoal">{row.feature}</span>
                  <span className="text-center">
                    {row.acj ? (
                      <Check size={18} className="text-gold mx-auto" />
                    ) : (
                      <span className="text-medium">—</span>
                    )}
                  </span>
                  <span className="text-center">
                    {row.typical ? (
                      <Check size={18} className="text-medium mx-auto" />
                    ) : (
                      <span className="text-medium">—</span>
                    )}
                  </span>
                </div>
              ))}
            </div>
          </AnimateOnScroll>
        </Container>
      </section>

      <CTABanner
        title="Ship with Confidence"
        subtitle="Experience the ACJ difference — book your next shipment today."
        primaryCTA={{ label: "Book a Shipment", href: "/book" }}
        secondaryCTA={{ label: "Get a Quote", href: "/rates" }}
      />
    </>
  );
}
