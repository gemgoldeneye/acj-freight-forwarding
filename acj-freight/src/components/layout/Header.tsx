"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone, Mail } from "lucide-react";
import { NAV_LINKS, COMPANY_INFO } from "@/lib/constants";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Desktop Topbar */}
      <div
        className={`hidden lg:block bg-offwhite border-b border-light text-sm transition-all duration-300 ${
          scrolled ? "h-0 overflow-hidden opacity-0" : "h-auto opacity-100"
        }`}
      >
        <div className="container-premium flex items-center justify-between py-2">
          <div className="flex items-center gap-6 text-warm">
            <a
              href={`tel:${COMPANY_INFO.phone}`}
              className="flex items-center gap-1.5 hover:text-gold transition-colors"
            >
              <Phone size={14} />
              {COMPANY_INFO.phone}
            </a>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="flex items-center gap-1.5 hover:text-gold transition-colors"
            >
              <Mail size={14} />
              {COMPANY_INFO.email}
            </a>
          </div>
          <span className="text-medium text-xs tracking-wide">
            {COMPANY_INFO.hours.weekdays}
          </span>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-white shadow-header"
            : "bg-white/95 backdrop-blur-md"
        }`}
      >
        <div className="container-premium flex items-center justify-between h-[72px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-lg gold-gradient flex items-center justify-center text-white font-bold font-serif text-lg shadow-sm">
              A
            </div>
            <div className="leading-tight">
              <span className="font-serif font-bold text-charcoal text-lg tracking-tight">
                ACJ
              </span>
              <span className="hidden sm:block text-[11px] text-medium tracking-[0.08em] uppercase">
                Freight Forwarding
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-[15px] font-medium text-warm hover:text-charcoal transition-colors relative group"
              >
                {link.label}
                <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </Link>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/track"
              className="px-5 py-2.5 text-sm font-semibold tracking-wide uppercase border-[1.5px] border-gold text-gold rounded-md hover:bg-gold hover:text-white transition-all duration-300"
            >
              Track
            </Link>
            <Link
              href="/book"
              className="px-5 py-2.5 text-sm font-semibold tracking-wide uppercase bg-gold text-white rounded-md hover:bg-gold-dark shadow-sm hover:shadow-gold transition-all duration-300"
            >
              Book Shipment
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              href="/book"
              className="px-4 py-2 text-xs font-semibold tracking-wide uppercase bg-gold text-white rounded-md"
            >
              Book
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 text-charcoal"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-all duration-300 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-charcoal/95 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={`absolute right-0 top-0 h-full w-[300px] bg-dark flex flex-col transition-transform duration-300 ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <span className="font-serif font-bold text-white text-lg">ACJ</span>
            <button
              onClick={() => setMobileOpen(false)}
              className="text-white/60 hover:text-white p-1"
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto py-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-6 py-3.5 text-base text-white/80 hover:text-gold hover:bg-white/5 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="p-6 space-y-3 border-t border-white/10">
            <Link
              href="/track"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center px-5 py-3 text-sm font-semibold uppercase tracking-wide border-[1.5px] border-gold text-gold rounded-md hover:bg-gold hover:text-white transition-all"
            >
              Track Shipment
            </Link>
            <Link
              href="/book"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center px-5 py-3 text-sm font-semibold uppercase tracking-wide bg-gold text-white rounded-md hover:bg-gold-dark transition-all"
            >
              Book Shipment
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
