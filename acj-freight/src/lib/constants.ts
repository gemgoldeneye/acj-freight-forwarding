export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Rates", href: "/rates" },
  { label: "Importing Guide", href: "/importing-guide" },
  { label: "Reviews", href: "/reviews" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
] as const;

export const SERVICES = [
  {
    title: "Sea Freight",
    description:
      "Cost-effective ocean freight solutions for bulk and containerized cargo across major global shipping routes.",
    icon: "Ship",
    href: "/services#sea-freight",
  },
  {
    title: "Air Freight",
    description:
      "Fast, reliable air cargo services for time-sensitive shipments with door-to-airport and airport-to-airport options.",
    icon: "Plane",
    href: "/services#air-freight",
  },
  {
    title: "Customs Assistance",
    description:
      "Expert customs brokerage and clearance support to ensure your goods pass through smoothly and compliantly.",
    icon: "FileCheck",
    href: "/services#customs",
  },
  {
    title: "Import Handling",
    description:
      "End-to-end import management from supplier coordination to final delivery at your warehouse or premises.",
    icon: "PackageCheck",
    href: "/services#import-handling",
  },
  {
    title: "Door-to-Door Delivery",
    description:
      "Complete logistics from origin to destination — we handle pickup, transit, customs, and final-mile delivery.",
    icon: "Truck",
    href: "/services#door-to-door",
  },
  {
    title: "Warehousing & Consolidation",
    description:
      "Secure storage and cargo consolidation services to optimize shipping costs and manage inventory efficiently.",
    icon: "Warehouse",
    href: "/services#warehousing",
  },
  {
    title: "Cargo Insurance",
    description:
      "Comprehensive cargo insurance options to protect your shipment against loss, damage, or unforeseen events.",
    icon: "ShieldCheck",
    href: "/services#insurance",
  },
  {
    title: "Documentation Support",
    description:
      "Professional handling of bills of lading, commercial invoices, packing lists, certificates, and all trade documents.",
    icon: "FileText",
    href: "/services#documentation",
  },
] as const;

export const TRUST_METRICS = [
  { value: "10+", label: "Years Experience" },
  { value: "500+", label: "Shipments Handled" },
  { value: "15+", label: "Countries Served" },
  { value: "24/7", label: "Customer Support" },
  { value: "100%", label: "Customs Compliance" },
  { value: "Safe", label: "Cargo Protection" },
] as const;

export const PROCESS_STEPS = [
  {
    step: 1,
    title: "Inquiry & Booking",
    description: "Submit your shipment details through our online form or contact our team directly.",
  },
  {
    step: 2,
    title: "Cargo Assessment",
    description: "We evaluate your cargo requirements and provide a tailored shipping plan and quote.",
  },
  {
    step: 3,
    title: "Documentation",
    description: "Our team handles all paperwork — customs forms, bills of lading, and compliance documents.",
  },
  {
    step: 4,
    title: "Shipment Dispatch",
    description: "Your cargo is collected, consolidated if needed, and dispatched via the optimal route.",
  },
  {
    step: 5,
    title: "Delivery & Tracking",
    description: "Track your shipment in real time until it arrives safely at its destination.",
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "ACJ handled our entire import process with professionalism and care. Our cargo arrived on time and in perfect condition. Truly a premium service.",
    author: "Sarah M.",
    role: "Operations Manager",
    company: "TechParts Global",
    rating: 5,
  },
  {
    quote:
      "We switched to ACJ after years with another forwarder. The difference in communication, transparency, and reliability has been remarkable.",
    author: "James K.",
    role: "Supply Chain Director",
    company: "Meridian Industries",
    rating: 5,
  },
  {
    quote:
      "Their customs assistance saved us weeks of delays. ACJ's team knows the regulations inside out and kept us fully informed throughout.",
    author: "Priya N.",
    role: "Import Coordinator",
    company: "FreshGoods Co.",
    rating: 5,
  },
  {
    quote:
      "From the first quote to final delivery, everything was seamless. ACJ treats every shipment like it matters — because to them, it does.",
    author: "David L.",
    role: "Managing Director",
    company: "Atlas Trading",
    rating: 5,
  },
] as const;

export const FAQ_CATEGORIES = [
  "General",
  "Shipping",
  "Pricing",
  "Customs",
  "Tracking",
  "Payments",
] as const;

export const FAQS = [
  {
    category: "General",
    question: "What is freight forwarding?",
    answer:
      "Freight forwarding is a service that coordinates and arranges the shipment of goods on behalf of importers and exporters. As your freight forwarder, ACJ handles logistics, documentation, customs clearance, and transportation to ensure your cargo reaches its destination efficiently.",
  },
  {
    category: "General",
    question: "What areas does ACJ Freight Forwarding service?",
    answer:
      "We provide freight forwarding services across 15+ countries, handling shipments from major ports and airports worldwide. Our primary routes cover Asia, Europe, North America, and Africa.",
  },
  {
    category: "General",
    question: "How do I get started with ACJ?",
    answer:
      "Simply fill out our booking form on the 'Book Your Shipment' page, or contact us directly via phone, email, or WhatsApp. Our team will respond within 24 hours with a tailored shipping plan and quote.",
  },
  {
    category: "Shipping",
    question: "What is the difference between sea freight and air freight?",
    answer:
      "Sea freight is more cost-effective for large or heavy shipments but takes longer (typically 2-6 weeks). Air freight is faster (3-7 days) but more expensive, making it ideal for time-sensitive or smaller shipments.",
  },
  {
    category: "Shipping",
    question: "How long does shipping typically take?",
    answer:
      "Transit times vary by route and method. Sea freight usually takes 2-6 weeks, while air freight takes 3-7 business days. Door-to-door delivery includes additional time for customs clearance and local delivery.",
  },
  {
    category: "Shipping",
    question: "Can you handle oversized or special cargo?",
    answer:
      "Yes, we handle a wide range of cargo types including oversized, heavy-lift, fragile, perishable, and hazardous goods. Contact us with your specific requirements for a tailored solution.",
  },
  {
    category: "Pricing",
    question: "How are shipping rates calculated?",
    answer:
      "Rates depend on several factors: cargo weight and dimensions, origin and destination, shipping method (sea/air), urgency, and any special handling requirements. We provide transparent, itemized quotes with no hidden fees.",
  },
  {
    category: "Pricing",
    question: "Are there any hidden fees?",
    answer:
      "No. ACJ is committed to full transparency. Your quote will include all charges — freight, handling, documentation, and any applicable duties or taxes. We break everything down so you know exactly what you're paying for.",
  },
  {
    category: "Pricing",
    question: "Do you offer cargo insurance?",
    answer:
      "Yes, we offer comprehensive cargo insurance assistance to protect your shipment against loss, damage, or unforeseen events during transit. We'll help you choose the right coverage for your cargo type and value.",
  },
  {
    category: "Customs",
    question: "What documents do I need for importing?",
    answer:
      "Typically you'll need: a commercial invoice, packing list, bill of lading or airway bill, certificate of origin, and any product-specific permits or certificates. Our documentation team will guide you through exactly what's required for your shipment.",
  },
  {
    category: "Customs",
    question: "How does customs clearance work?",
    answer:
      "Our customs team prepares and submits all required documentation to the relevant authorities, manages any inspections or queries, calculates duties and taxes, and ensures your goods are released promptly. We handle the complexity so you don't have to.",
  },
  {
    category: "Tracking",
    question: "How do I track my shipment?",
    answer:
      "Visit our 'Track Shipment' page and enter your unique tracking number. You'll see real-time status updates including current location, estimated arrival, and any milestones your cargo has passed.",
  },
  {
    category: "Tracking",
    question: "How often is tracking information updated?",
    answer:
      "Tracking information is updated at each major milestone — when cargo is collected, loaded, in transit, clearing customs, and delivered. For sea freight, updates typically occur every 1-2 days; for air freight, more frequently.",
  },
  {
    category: "Payments",
    question: "What payment methods do you accept?",
    answer:
      "We accept bank transfers, mobile money, and cash deposits. Payment details and banking information will be provided on your invoice. All payments are confirmed within 24 hours of receipt.",
  },
  {
    category: "Payments",
    question: "How do I upload proof of payment?",
    answer:
      "Visit our 'Upload Proof of Payment' page, enter your booking reference and payment details, then upload a screenshot or PDF of your payment confirmation. You'll receive an email confirmation once we've verified your payment.",
  },
] as const;

export const COMPANY_INFO = {
  name: "ACJ Freight Forwarding",
  tagline: "Your Cargo. Our Commitment.",
  email: "info@acjfreight.com",
  phone: "+1 (555) 000-0000",
  whatsapp: "+15550000000",
  address: "123 Logistics Avenue, Port District, City, Country",
  hours: {
    weekdays: "Monday – Friday: 8:00 AM – 5:00 PM",
    saturday: "Saturday: 9:00 AM – 1:00 PM",
    sunday: "Sunday: Closed",
  },
  social: {
    facebook: "#",
    instagram: "#",
    linkedin: "#",
    twitter: "#",
  },
} as const;
