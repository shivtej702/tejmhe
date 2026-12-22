import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone, MessageCircle, Mail } from "lucide-react";
import Logo, { LogoLink } from "./Logo";
import { useEnquiry } from "./EnquiryProvider";
import { SITE, waGeneral } from "../config/site";

const LINKS = [
  { to: "/", label: "Home", id: "home" },
  { to: "/about", label: "About Us", id: "about" },
  { to: "/rentals", label: "Rental Equipment", id: "rentals" },
  { to: "/sales", label: "Equipment for Sale", id: "sales" },
  { to: "/contact", label: "Contact Us", id: "contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { openEnquiry } = useEnquiry();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        data-testid="navbar"
        className={`sticky top-0 z-50 border-b bg-navy/95 backdrop-blur-md transition-all duration-300 ${
          scrolled
            ? "border-white/10 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)]"
            : "border-transparent"
        }`}
      >
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <LogoLink dark tagline />

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              data-testid={`nav-link-${l.id}`}
              className={({ isActive }) =>
                `group relative py-2 font-mono text-[12px] font-medium uppercase tracking-[0.16em] transition-colors ${
                  isActive ? "text-brand-yellow" : "text-slate-300 hover:text-white"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {l.label}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-0.5 left-0 h-[2px] bg-brand-yellow transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-5 xl:flex">
          <a
            href={SITE.phonePrimaryHref}
            data-testid="nav-phone-link"
            className="flex items-center gap-2 font-mono text-[13px] text-slate-300 transition-colors hover:text-brand-yellow"
          >
            <Phone className="h-4 w-4 text-brand-yellow" aria-hidden="true" />
            {SITE.phonePrimary}
          </a>
        </div>

        <button
          onClick={() => openEnquiry("quick")}
          data-testid="get-a-quote-button"
          className="hidden rounded-md bg-brand-yellow px-5 py-2.5 font-display text-sm font-bold text-navy shadow-[0_0_28px_rgba(234,179,8,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-yellow-hover sm:block"
        >
          Get a Quote
        </button>

        <button
          onClick={() => setOpen(true)}
          data-testid="mobile-menu-button"
          aria-label="Open navigation menu"
          className="flex h-11 w-11 items-center justify-center rounded-md border border-white/15 text-white transition hover:border-brand-yellow hover:text-brand-yellow lg:hidden"
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] flex flex-col bg-navy lg:hidden"
            data-testid="mobile-menu"
          >
            <div className="flex h-[74px] items-center justify-between border-b border-white/10 px-4 sm:px-6">
              <Logo dark tagline />
              <button
                onClick={() => setOpen(false)}
                data-testid="mobile-menu-close-button"
                aria-label="Close navigation menu"
                className="flex h-11 w-11 items-center justify-center rounded-md border border-white/15 text-white transition hover:border-brand-yellow hover:text-brand-yellow"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <nav className="flex flex-1 flex-col justify-center gap-1 px-6" aria-label="Mobile">
              {LINKS.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.07, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <NavLink
                    to={l.to}
                    end={l.to === "/"}
                    onClick={() => setOpen(false)}
                    data-testid={`mobile-nav-link-${l.id}`}
                    className={({ isActive }) =>
                      `group flex items-center justify-between border-b border-white/5 py-4 font-display text-2xl font-bold tracking-tight transition-colors ${
                        isActive ? "text-brand-yellow" : "text-white hover:text-brand-yellow"
                      }`
                    }
                  >
                    {l.label}
                    <span className="font-mono text-xs text-slate-500">0{i + 1}</span>
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.4 }}
              className="grid grid-cols-2 gap-3 p-6"
            >
              <button
                onClick={() => {
                  setOpen(false);
                  openEnquiry("quick");
                }}
                data-testid="mobile-get-a-quote-button"
                className="col-span-2 rounded-md bg-brand-yellow py-3.5 font-display text-base font-bold text-navy"
              >
                Get a Quote
              </button>
              <a
                href={SITE.phonePrimaryHref}
                data-testid="mobile-call-button"
                className="flex items-center justify-center gap-2 rounded-md border border-white/15 py-3.5 font-mono text-sm text-white"
              >
                <Phone className="h-4 w-4 text-brand-yellow" /> Call Now
              </a>
              <a
                href={waGeneral()}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="mobile-whatsapp-button"
                className="flex items-center justify-center gap-2 rounded-md bg-[#25D366] py-3.5 font-mono text-sm font-bold text-white"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
              <a
                href={`mailto:${SITE.email}`}
                data-testid="mobile-email-button"
                className="col-span-2 flex items-center justify-center gap-2 rounded-md border border-white/15 py-3 font-mono text-xs text-slate-300"
              >
                <Mail className="h-4 w-4 text-brand-yellow" /> {SITE.email}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
