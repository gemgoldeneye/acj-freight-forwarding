import type { Metadata } from "next";
import { Target, Eye, Heart, Award, Users, Globe } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/shared/Container";
import AnimateOnScroll from "@/components/shared/AnimateOnScroll";
import SectionHeading from "@/components/shared/SectionHeading";
import CTABanner from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about ACJ Freight Forwarding — our story, mission, and commitment to delivering premium freight forwarding services worldwide.",
};

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To deliver reliable, transparent, and premium freight forwarding services that empower businesses to move their goods across the globe with confidence and ease.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To become the most trusted name in freight forwarding — known for professionalism, integrity, and an unwavering commitment to our clients' success.",
  },
  {
    icon: Heart,
    title: "Our Values",
    description:
      "Reliability, transparency, professionalism, responsiveness, and care. Every decision we make is guided by these core principles.",
  },
];

const milestones = [
  { year: "2014", title: "Founded", description: "ACJ Freight Forwarding established with a commitment to premium logistics." },
  { year: "2016", title: "Regional Expansion", description: "Expanded operations to cover 5+ countries with dedicated partner networks." },
  { year: "2018", title: "500th Shipment", description: "Reached a milestone of 500 successful shipments with zero major claims." },
  { year: "2020", title: "Digital Transformation", description: "Launched online booking and real-time shipment tracking for all clients." },
  { year: "2023", title: "15+ Countries", description: "Now serving clients across 15+ countries with sea and air freight solutions." },
  { year: "2026", title: "Premium Rebrand", description: "Unveiled our new premium brand identity and enhanced digital platform." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About ACJ Freight Forwarding"
        subtitle="Your trusted logistics partner — delivering excellence in freight forwarding since 2014."
      />

      {/* Company Story */}
      <section className="bg-white section-padding">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimateOnScroll direction="left">
              <div className="aspect-[4/3] rounded-2xl bg-cream flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 rounded-full gold-gradient mx-auto mb-4 flex items-center justify-center shadow-lg">
                    <span className="font-serif font-bold text-white text-3xl">ACJ</span>
                  </div>
                  <p className="text-medium text-sm font-medium tracking-wide uppercase">Est. 2014</p>
                </div>
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll direction="right">
              <span className="text-gold text-sm font-semibold tracking-[0.1em] uppercase">Our Story</span>
              <h2 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal mt-3 mb-6">
                Built on Trust, Driven by Excellence
              </h2>
              <div className="space-y-4 text-warm leading-relaxed">
                <p>
                  ACJ Freight Forwarding was founded with a simple belief: that businesses deserve a freight partner they can truly rely on. From our earliest days, we set out to redefine what freight forwarding looks like — moving beyond the transactional to build genuine partnerships with every client.
                </p>
                <p>
                  What started as a small operation focused on sea freight has grown into a comprehensive logistics service covering air freight, customs assistance, door-to-door delivery, warehousing, and full documentation support. Our growth has been steady and intentional — always prioritizing service quality over rapid expansion.
                </p>
                <p>
                  Today, we serve businesses across 15+ countries, handling hundreds of shipments each year with the same care and attention we gave to our very first. Our clients stay with us because we deliver on our promises — every time.
                </p>
              </div>
            </AnimateOnScroll>
          </div>
        </Container>
      </section>

      {/* Mission, Vision, Values */}
      <section className="bg-offwhite section-padding">
        <Container>
          <SectionHeading title="What Drives Us" />
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((item, i) => {
              const Icon = item.icon;
              return (
                <AnimateOnScroll key={item.title} delay={i * 0.1}>
                  <div className="bg-white rounded-xl p-8 border border-light border-t-[3px] border-t-gold h-full">
                    <Icon size={28} className="text-gold mb-5" strokeWidth={1.5} />
                    <h3 className="font-semibold text-charcoal text-lg mb-3">{item.title}</h3>
                    <p className="text-warm text-sm leading-relaxed">{item.description}</p>
                  </div>
                </AnimateOnScroll>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Milestones */}
      <section className="bg-white section-padding">
        <Container>
          <SectionHeading
            title="Our Journey"
            subtitle="Key milestones in ACJ's growth story."
          />
          <div className="max-w-2xl mx-auto">
            {milestones.map((milestone, i) => (
              <AnimateOnScroll key={milestone.year + milestone.title} delay={i * 0.1}>
                <div className="flex gap-6 pb-8 last:pb-0">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-gold/10 border-2 border-gold/30 flex items-center justify-center shrink-0">
                      <span className="text-xs font-bold text-gold">{milestone.year}</span>
                    </div>
                    {i < milestones.length - 1 && (
                      <div className="w-[2px] flex-1 bg-gold/15 mt-2" />
                    )}
                  </div>
                  <div className="pt-2.5">
                    <h4 className="font-semibold text-charcoal mb-1">{milestone.title}</h4>
                    <p className="text-sm text-warm leading-relaxed">{milestone.description}</p>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </Container>
      </section>

      {/* Partners */}
      <section className="bg-pale py-14">
        <Container>
          <div className="flex flex-wrap items-center justify-center gap-10 lg:gap-16">
            {[Award, Users, Globe, Target, Eye, Heart].map((Icon, i) => (
              <div key={i} className="flex items-center gap-2 text-medium/40">
                <Icon size={28} strokeWidth={1} />
                <span className="text-sm font-medium tracking-wide">Partner {i + 1}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTABanner
        title="Ready to Work with ACJ?"
        subtitle="Join hundreds of businesses that trust us with their cargo."
        primaryCTA={{ label: "Book a Shipment", href: "/book" }}
        secondaryCTA={{ label: "Contact Us", href: "/contact" }}
      />
    </>
  );
}
