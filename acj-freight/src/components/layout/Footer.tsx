import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { FacebookIcon, InstagramIcon, LinkedinIcon, TwitterIcon } from "@/components/shared/SocialIcons";
import { COMPANY_INFO, NAV_LINKS, SERVICES } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-dark text-white/80">
      {/* Main Footer */}
      <div className="container-premium py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:pr-4">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-10 h-10 rounded-lg gold-gradient flex items-center justify-center text-white font-bold font-serif text-lg">
                A
              </div>
              <div className="leading-tight">
                <span className="font-serif font-bold text-white text-lg tracking-tight">
                  ACJ
                </span>
                <span className="block text-[11px] text-white/50 tracking-[0.08em] uppercase">
                  Freight Forwarding
                </span>
              </div>
            </Link>
            <p className="text-sm text-white/60 leading-relaxed mb-6">
              Your trusted freight forwarding partner. We combine industry
              expertise with personalized service to ensure your cargo arrives
              safely, on time, and without hassle.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: FacebookIcon, href: COMPANY_INFO.social.facebook, label: "Facebook" },
                { icon: InstagramIcon, href: COMPANY_INFO.social.instagram, label: "Instagram" },
                { icon: LinkedinIcon, href: COMPANY_INFO.social.linkedin, label: "LinkedIn" },
                { icon: TwitterIcon, href: COMPANY_INFO.social.twitter, label: "Twitter" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:text-gold hover:border-gold transition-all duration-300"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-[0.08em] mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/why-choose-us"
                  className="text-sm text-white/60 hover:text-gold transition-colors"
                >
                  Why Choose Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-[0.08em] mb-5">
              Services
            </h4>
            <ul className="space-y-3">
              {SERVICES.map((service) => (
                <li key={service.title}>
                  <Link
                    href={service.href}
                    className="text-sm text-white/60 hover:text-gold transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-[0.08em] mb-5">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="flex items-start gap-3 text-sm text-white/60 hover:text-gold transition-colors"
                >
                  <Phone size={16} className="mt-0.5 shrink-0 text-gold/70" />
                  {COMPANY_INFO.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex items-start gap-3 text-sm text-white/60 hover:text-gold transition-colors"
                >
                  <Mail size={16} className="mt-0.5 shrink-0 text-gold/70" />
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/60">
                <MapPin size={16} className="mt-0.5 shrink-0 text-gold/70" />
                {COMPANY_INFO.address}
              </li>
              <li className="flex items-start gap-3 text-sm text-white/60">
                <Clock size={16} className="mt-0.5 shrink-0 text-gold/70" />
                <div>
                  <div>{COMPANY_INFO.hours.weekdays}</div>
                  <div>{COMPANY_INFO.hours.saturday}</div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-premium py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <span>
            &copy; {new Date().getFullYear()} ACJ Freight Forwarding. All
            rights reserved.
          </span>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-white/70 transition-colors">
              Privacy Policy
            </Link>
            <span className="text-white/20">|</span>
            <Link href="/terms" className="hover:text-white/70 transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
