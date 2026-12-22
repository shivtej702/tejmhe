import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, MessageCircle, ArrowUpRight, User } from "lucide-react";
import Logo from "./Logo";
import { SITE, waGeneral, mapsDirections } from "../config/site";
import { RENTAL_ITEMS, SALE_ITEMS } from "../data/content";

const NAV = [
  { to: "/", label: "Home", id: "home" },
  { to: "/about", label: "About Us", id: "about" },
  { to: "/rentals", label: "Rental Equipment", id: "rentals" },
  { to: "/sales", label: "Equipment for Sale", id: "sales" },
  { to: "/contact", label: "Contact Us", id: "contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-brand-yellow/25 bg-navy-deep text-slate-400">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.5fr_0.9fr_1fr_1fr_1.4fr] lg:gap-8 lg:px-8">
        <div className="flex flex-col items-start gap-4">
          <Logo dark tagline />
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500">
            {SITE.legalName}
          </p>
          <p className="max-w-xs text-sm leading-relaxed">
            Material handling equipment on rent and for sale — forklifts, stackers, reach
            trucks, pallet trucks, tyres, spare parts and accessories for warehouses and
            industries across Pune &amp; Maharashtra.
          </p>
          <a
            href={waGeneral()}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="footer-whatsapp-link"
            className="mt-1 inline-flex items-center gap-2 rounded-md bg-[#25D366] px-4 py-2.5 font-display text-sm font-bold text-white transition hover:bg-[#1EB855]"
          >
            <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
          </a>
        </div>

        <div>
          <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-brand-yellow">
            Quick Links
          </h3>
          <ul className="mt-5 space-y-3 text-sm">
            {NAV.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  data-testid={`footer-nav-link-${l.id}`}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-brand-yellow">
            Rental Equipment
          </h3>
          <ul className="mt-5 space-y-3 text-sm">
            {RENTAL_ITEMS.map((item) => (
              <li key={item.slug}>
                <Link
                  to="/rentals"
                  data-testid={`footer-rental-link-${item.slug}`}
                  className="transition-colors hover:text-white"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-brand-yellow">
            For Sale
          </h3>
          <ul className="mt-5 space-y-3 text-sm">
            {SALE_ITEMS.map((item) => (
              <li key={item.slug}>
                <Link
                  to="/sales"
                  data-testid={`footer-sale-link-${item.slug}`}
                  className="transition-colors hover:text-white"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-brand-yellow">
            Contact
          </h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3">
              <User className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" aria-hidden="true" />
              <span>
                {SITE.contactPerson}
                <span className="block text-xs text-slate-500">Contact Person</span>
              </span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" aria-hidden="true" />
              <span>
                <a href={SITE.phonePrimaryHref} data-testid="footer-phone-primary" className="block transition-colors hover:text-white">
                  {SITE.phonePrimary}
                </a>
                <a href={SITE.phoneAdditionalHref} data-testid="footer-phone-additional" className="block transition-colors hover:text-white">
                  {SITE.phoneAdditional}
                </a>
              </span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" aria-hidden="true" />
              <a href={`mailto:${SITE.email}`} data-testid="footer-email-link" className="break-all transition-colors hover:text-white">
                {SITE.email}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" aria-hidden="true" />
              <span className="leading-relaxed">{SITE.address}</span>
            </li>
            <li>
              <a
                href={mapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-directions-link"
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-brand-yellow transition hover:text-white"
              >
                Google Maps <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-center text-xs sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <p data-testid="footer-copyright">
            © {new Date().getFullYear()} <span className="text-white">TEJ MHE</span> — {SITE.legalName}. All
            rights reserved. <span className="mx-1.5 text-slate-600">•</span>{" "}
            <span className="font-mono text-[11px] text-slate-300" data-testid="footer-gstin">
              GSTIN: {SITE.gstin}
            </span>
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-600">
            Material Handling Equipment • Rental • Sales • Services
          </p>
        </div>
      </div>
    </footer>
  );
}
