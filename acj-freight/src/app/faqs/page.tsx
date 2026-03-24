"use client";

import { useState } from "react";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/shared/Container";
import Accordion from "@/components/ui/Accordion";
import Button from "@/components/ui/Button";
import AnimateOnScroll from "@/components/shared/AnimateOnScroll";
import { FAQS, FAQ_CATEGORIES } from "@/lib/constants";
import { MessageCircle } from "lucide-react";

export default function FAQsPage() {
  const [activeCategory, setActiveCategory] = useState<string>("General");

  const filteredFaqs = FAQS.filter((faq) => faq.category === activeCategory);

  return (
    <>
      <PageHero
        title="Frequently Asked Questions"
        subtitle="Find answers to common questions about our freight forwarding services."
      />

      <section className="bg-offwhite section-padding">
        <Container>
          <div className="max-w-3xl mx-auto">
            {/* Category Tabs */}
            <AnimateOnScroll>
              <div className="flex flex-wrap gap-2 mb-10 justify-center">
                {FAQ_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                      activeCategory === category
                        ? "bg-gold text-white shadow-gold"
                        : "bg-white text-warm border border-light hover:border-gold/30 hover:text-gold"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </AnimateOnScroll>

            {/* Accordion */}
            <AnimateOnScroll>
              <Accordion
                items={filteredFaqs.map((faq) => ({
                  question: faq.question,
                  answer: faq.answer,
                }))}
              />
            </AnimateOnScroll>

            {/* Still have questions */}
            <AnimateOnScroll>
              <div className="mt-14 text-center bg-white rounded-2xl border border-light p-10">
                <MessageCircle size={32} className="mx-auto mb-4 text-gold" />
                <h3 className="font-serif text-2xl font-bold text-charcoal mb-3">
                  Still Have Questions?
                </h3>
                <p className="text-warm mb-6 max-w-md mx-auto">
                  Can&apos;t find what you&apos;re looking for? Our team is ready to help.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <Button href="/contact">Contact Us</Button>
                  <Button href="/book" variant="secondary">
                    Book a Shipment
                  </Button>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </Container>
      </section>
    </>
  );
}
