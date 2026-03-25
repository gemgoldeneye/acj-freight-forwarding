import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { FacebookIcon, InstagramIcon, LinkedinIcon } from "@/components/shared/SocialIcons";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/shared/Container";
import AnimateOnScroll from "@/components/shared/AnimateOnScroll";
import ContactForm from "@/components/forms/ContactForm";
import { COMPANY_INFO } from "@/lib/constants";
import { getLocalBusinessSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with ACJ Freight Forwarding. Call, email, WhatsApp, or visit us — we're here to help with all your freight and logistics needs.",
};

const contactMethods = [
  {
    icon: Phone,
    title: "Phone",
    value: COMPANY_INFO.phone,
    href: `tel:${COMPANY_INFO.phone}`,
    description: "Mon-Fri, 8AM-5PM",
  },
  {
    icon: Mail,
    title: "Email",
    value: COMPANY_INFO.email,
    href: `mailto:${COMPANY_INFO.email}`,
    description: "We respond within 24 hours",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "Chat with us",
    href: `https://wa.me/${COMPANY_INFO.whatsapp}`,
    description: "Quick responses, anytime",
  },
  {
    icon: MapPin,
    title: "Office",
    value: COMPANY_INFO.address,
    href: "#map",
    description: "Visit us in person",
  },
];

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getLocalBusinessSchema()) }}
      />
      <PageHero
        title="Get In Touch"
        subtitle="We're here to help with all your freight and logistics needs."
      />

      {/* Contact Methods */}
      <section className="bg-offwhite py-12 border-b border-light">
        <Container>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {contactMethods.map((method, i) => {
              const Icon = method.icon;
              return (
                <AnimateOnScroll key={method.title} delay={i * 0.1}>
                  <a
                    href={method.href}
                    target={method.href.startsWith("http") ? "_blank" : undefined}
                    rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group bg-white rounded-xl border border-light p-6 text-center hover:border-gold/30 hover:shadow-md transition-all duration-300 block"
                  >
                    <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-gold/20 transition-colors">
                      <Icon size={20} className="text-gold" />
                    </div>
                    <h3 className="font-semibold text-charcoal text-sm mb-1">{method.title}</h3>
                    <p className="text-gold text-sm font-medium mb-1">{method.value}</p>
                    <p className="text-xs text-medium">{method.description}</p>
                  </a>
                </AnimateOnScroll>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Form + Details */}
      <section className="bg-white section-padding">
        <Container>
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Form — 3 columns */}
            <div className="lg:col-span-3">
              <AnimateOnScroll direction="left">
                <h2 className="font-serif text-2xl lg:text-3xl font-bold text-charcoal mb-2">
                  Send Us a Message
                </h2>
                <p className="text-warm mb-8">
                  Fill out the form below and we&apos;ll get back to you within 24 hours.
                </p>
                <div className="bg-offwhite rounded-2xl border border-light p-6 lg:p-8">
                  <ContactForm />
                </div>
              </AnimateOnScroll>
            </div>

            {/* Info — 2 columns */}
            <div className="lg:col-span-2">
              <AnimateOnScroll direction="right">
                <h2 className="font-serif text-2xl lg:text-3xl font-bold text-charcoal mb-2">
                  Office Details
                </h2>
                <p className="text-warm mb-8">
                  Visit us or reach out through any channel.
                </p>

                {/* Business Hours */}
                <div className="bg-offwhite rounded-xl border border-light p-6 mb-6">
                  <h3 className="flex items-center gap-2 font-semibold text-charcoal text-sm mb-4">
                    <Clock size={16} className="text-gold" />
                    Business Hours
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-warm">
                      <span>Monday – Friday</span>
                      <span className="font-medium text-charcoal">8:00 AM – 5:00 PM</span>
                    </div>
                    <div className="flex justify-between text-warm">
                      <span>Saturday</span>
                      <span className="font-medium text-charcoal">9:00 AM – 1:00 PM</span>
                    </div>
                    <div className="flex justify-between text-warm">
                      <span>Sunday</span>
                      <span className="font-medium text-medium">Closed</span>
                    </div>
                  </div>
                </div>

                {/* Map placeholder */}
                <div id="map" className="bg-cream rounded-xl border border-light h-56 flex items-center justify-center mb-6">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY_INFO.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-center group"
                  >
                    <MapPin size={28} className="mx-auto mb-2 text-gold/50 group-hover:text-gold transition-colors" />
                    <p className="text-sm text-medium group-hover:text-gold transition-colors">View on Google Maps</p>
                  </a>
                </div>

                {/* Social */}
                <div className="flex items-center gap-3">
                  <span className="text-sm text-warm">Follow us:</span>
                  {[
                    { icon: FacebookIcon, href: COMPANY_INFO.social.facebook },
                    { icon: InstagramIcon, href: COMPANY_INFO.social.instagram },
                    { icon: LinkedinIcon, href: COMPANY_INFO.social.linkedin },
                  ].map(({ icon: Icon, href }, i) => (
                    <a
                      key={i}
                      href={href}
                      className="w-9 h-9 rounded-full border border-light flex items-center justify-center text-warm hover:text-gold hover:border-gold transition-all"
                    >
                      <Icon size={16} />
                    </a>
                  ))}
                </div>
              </AnimateOnScroll>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
