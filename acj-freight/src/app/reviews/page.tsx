import type { Metadata } from "next";
import { Star, Quote } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/shared/Container";
import AnimateOnScroll from "@/components/shared/AnimateOnScroll";
import SectionHeading from "@/components/shared/SectionHeading";
import Button from "@/components/ui/Button";
import CTABanner from "@/components/sections/CTABanner";
import { TESTIMONIALS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Customer Reviews",
  description:
    "Read what our clients say about ACJ Freight Forwarding. Trusted by businesses worldwide for reliable, transparent freight services.",
};

const additionalReviews = [
  {
    quote: "ACJ simplified our entire importing process. Their documentation team is exceptional — no delays, no surprises.",
    author: "Michael T.",
    role: "Procurement Manager",
    company: "BuildRight Supplies",
    rating: 5,
  },
  {
    quote: "We ship fragile electronics internationally. ACJ handles every package with the care it deserves. Highly recommend.",
    author: "Aisha B.",
    role: "Logistics Lead",
    company: "Nexus Electronics",
    rating: 5,
  },
  {
    quote: "Transparent pricing and responsive customer service. ACJ has been our go-to forwarder for three years running.",
    author: "Robert K.",
    role: "Business Owner",
    company: "Savannah Traders",
    rating: 5,
  },
  {
    quote: "From customs clearance to door-to-door delivery, ACJ managed everything flawlessly. Outstanding professionalism.",
    author: "Chen W.",
    role: "Import Director",
    company: "Pacific Goods Ltd",
    rating: 5,
  },
];

const allReviews = [...TESTIMONIALS, ...additionalReviews];

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        title="What Our Clients Say"
        subtitle="Real feedback from businesses that trust ACJ with their freight."
      />

      {/* Stats */}
      <section className="bg-offwhite border-b border-light py-12">
        <Container>
          <div className="flex flex-wrap items-center justify-center gap-10 lg:gap-16">
            {[
              { value: "500+", label: "Shipments Handled" },
              { value: "98%", label: "Client Satisfaction" },
              { value: "4.9/5", label: "Average Rating" },
              { value: "50+", label: "Repeat Clients" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <span className="block text-2xl font-bold text-gold font-serif">{stat.value}</span>
                <span className="text-sm text-warm">{stat.label}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Featured Review */}
      <section className="bg-white section-padding">
        <Container>
          <AnimateOnScroll>
            <div className="max-w-3xl mx-auto text-center relative bg-offwhite rounded-2xl p-10 lg:p-14">
              <span className="absolute top-4 left-8 text-[140px] font-serif leading-none text-gold/10 select-none pointer-events-none">
                &ldquo;
              </span>
              <div className="relative z-10">
                <div className="flex items-center justify-center gap-1 mb-6">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={20} className="text-gold fill-gold" />
                  ))}
                </div>
                <blockquote className="text-xl lg:text-2xl text-charcoal font-medium leading-relaxed mb-6 font-serif">
                  &ldquo;{allReviews[0].quote}&rdquo;
                </blockquote>
                <p className="font-semibold text-charcoal">{allReviews[0].author}</p>
                <p className="text-sm text-warm">{allReviews[0].role}, {allReviews[0].company}</p>
              </div>
            </div>
          </AnimateOnScroll>
        </Container>
      </section>

      {/* Review Grid */}
      <section className="bg-offwhite section-padding">
        <Container>
          <SectionHeading title="More Client Experiences" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allReviews.slice(1).map((review, i) => (
              <AnimateOnScroll key={review.author} delay={i * 0.08}>
                <div className="bg-white rounded-xl border border-light p-7 h-full flex flex-col">
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: review.rating }).map((_, j) => (
                      <Star key={j} size={14} className="text-gold fill-gold" />
                    ))}
                  </div>
                  <blockquote className="text-warm leading-relaxed mb-6 flex-1">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                  <div className="border-t border-light pt-4">
                    <p className="font-semibold text-charcoal text-sm">{review.author}</p>
                    <p className="text-xs text-medium">{review.role}, {review.company}</p>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </Container>
      </section>

      {/* Submit Review */}
      <section className="bg-white section-padding">
        <Container>
          <div className="max-w-md mx-auto text-center">
            <Quote size={32} className="mx-auto mb-4 text-gold/40" />
            <h3 className="font-serif text-2xl font-bold text-charcoal mb-3">
              Share Your Experience
            </h3>
            <p className="text-warm mb-6">
              Shipped with ACJ? We&apos;d love to hear about your experience.
            </p>
            <Button href="/contact" variant="secondary">
              Write a Review
            </Button>
          </div>
        </Container>
      </section>

      <CTABanner
        title="Ready to Experience ACJ?"
        subtitle="Join our growing family of satisfied clients."
      />
    </>
  );
}
