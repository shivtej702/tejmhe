import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowLeftRight,
  Layers,
  SlidersHorizontal,
  Warehouse,
  Headset,
  ClipboardCheck,
} from "lucide-react";
import Seo from "../components/Seo";
import Marquee from "../components/Marquee";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import EquipmentCard from "../components/EquipmentCard";
import { useEnquiry } from "../components/EnquiryProvider";
import {
  HERO_IMAGE,
  HERO_IMAGE_ALT,
  RENTAL_ITEMS,
  SALE_ITEMS,
  SERVICES,
  WHY_POINTS,
  INDUSTRIES,
} from "../data/content";

const ICONS = {
  Layers,
  ArrowLeftRight,
  SlidersHorizontal,
  Warehouse,
  Headset,
  ClipboardCheck,
};

const HEADLINE_LINES = ["Complete Material", "Handling Solutions", "for Your Business"];

export default function Home() {
  const { openEnquiry } = useEnquiry();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <>
      <Seo
        title="TEJ MHE | Forklift Rental & Sales in Pune | Material Handling Equipment"
        description="TEJ MHE (TEJ SALES AND SERVICES), Pune — forklift rental in Pune, forklift on rent, electric & diesel forklift rental, forklift sales, stackers, reach trucks, hand pallet trucks, tyres & spare parts. Get a quotation on WhatsApp."
      />

      {/* ---------- HERO ---------- */}
      <section
        ref={heroRef}
        className="grain relative flex min-h-[100svh] flex-col overflow-hidden bg-navy"
        data-testid="hero-section"
      >
        <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0">
          <img
            src={HERO_IMAGE}
            alt={HERO_IMAGE_ALT}
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/95 via-navy/75 to-navy/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-transparent to-navy/50" />
        </motion.div>

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pb-16 pt-32 sm:px-6 lg:px-8">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center gap-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-brand-yellow"
          >
            <span className="inline-block h-2 w-2 rotate-45 bg-brand-yellow" aria-hidden="true" />
            Material Handling Equipment — Pune, Maharashtra
          </motion.p>

          <h1 className="mt-5 max-w-4xl font-display text-[2.7rem] font-black leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            {HEADLINE_LINES.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: "112%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.2 + i * 0.14, ease: [0.22, 1, 0.36, 1] }}
                >
                  {i === 2 ? <span className="text-brand-yellow">{line}</span> : line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            Your trusted partner for forklift rentals, equipment sales, and material handling
            solutions. Find the right equipment for your warehouse and industrial operations with
            TEJ MHE.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Link
              to="/rentals"
              data-testid="hero-explore-equipment-btn"
              className="inline-flex items-center gap-2 rounded-md bg-brand-yellow px-7 py-4 font-display text-base font-bold text-navy shadow-[0_14px_40px_-12px_rgba(234,179,8,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-yellow-hover"
            >
              Explore Our Equipment <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <button
              onClick={() => openEnquiry("quick")}
              data-testid="hero-get-quote-btn"
              className="inline-flex items-center gap-2 rounded-md border border-white/25 px-7 py-4 font-display text-base font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-yellow hover:text-brand-yellow"
            >
              Get a Quote
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.1 }}
            className="mt-14 grid max-w-3xl gap-4 sm:grid-cols-2"
          >
            <Link
              to="/rentals"
              data-testid="hero-highlight-rent"
              className="group relative overflow-hidden rounded-xl border border-white/10 border-l-4 border-l-brand-yellow bg-white/5 p-5 backdrop-blur-md transition-colors duration-300 hover:bg-white/10"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-yellow">
                For Hire
              </p>
              <p className="mt-1.5 font-display text-xl font-extrabold tracking-tight text-white">
                EQUIPMENT ON RENT
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                Forklifts &amp; warehouse equipment for short and long-term operational
                requirements.
              </p>
              <ArrowUpRight
                className="absolute right-4 top-4 h-5 w-5 text-slate-500 transition-colors group-hover:text-brand-yellow"
                aria-hidden="true"
              />
            </Link>
            <Link
              to="/sales"
              data-testid="hero-highlight-sale"
              className="group relative overflow-hidden rounded-xl border border-white/10 border-l-4 border-l-brand-orange bg-white/5 p-5 backdrop-blur-md transition-colors duration-300 hover:bg-white/10"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-orange">
                For Purchase
              </p>
              <p className="mt-1.5 font-display text-xl font-extrabold tracking-tight text-white">
                EQUIPMENT FOR SALE
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                Forklifts, stackers, pallet trucks, tyres, spare parts &amp; accessories.
              </p>
              <ArrowUpRight
                className="absolute right-4 top-4 h-5 w-5 text-slate-500 transition-colors group-hover:text-brand-orange"
                aria-hidden="true"
              />
            </Link>
          </motion.div>
        </div>
      </section>

      <Marquee />

      {/* ---------- SERVICES ---------- */}
      <section className="bg-white py-24" data-testid="services-section">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Services"
            title="Rental & Sales — complete material handling support"
            sub="Two focused service lines to keep your operation moving: equipment on rent for flexible capacity, and equipment for sale for long-term ownership."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {SERVICES.map((s, i) => (
              <Reveal key={s.id} delay={i * 0.1} className="h-full">
                <article
                  className="group grid h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:grid-cols-2"
                  data-testid={`service-card-${s.id}`}
                >
                  <div className="relative min-h-[240px] overflow-hidden">
                    <img
                      src={s.image}
                      alt={s.alt}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span
                      className={`absolute left-4 top-4 rounded px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] ${
                        s.accent === "yellow"
                          ? "bg-brand-yellow text-navy"
                          : "bg-brand-orange text-white"
                      }`}
                    >
                      {s.badge}
                    </span>
                  </div>
                  <div className="flex flex-col justify-center gap-3 p-7">
                    <h3 className="font-display text-2xl font-bold tracking-tight text-navy">
                      {s.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">{s.description}</p>
                    <Link
                      to={s.to}
                      data-testid={`service-${s.id}-cta`}
                      className="mt-2 inline-flex w-fit items-center gap-2 rounded-md bg-navy px-5 py-3 font-display text-sm font-bold text-white transition-all duration-300 hover:gap-3 hover:bg-navy-surface"
                    >
                      {s.cta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FEATURED RENTAL EQUIPMENT ---------- */}
      <section className="border-t border-slate-200 bg-slate-50 py-24" data-testid="featured-rental-section">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Featured Rental Equipment"
              title="Equipment on rent for every warehouse task"
              sub="From indoor electric trucks to heavy outdoor diesel forklifts — enquire on any equipment and continue directly on WhatsApp."
            />
            <Reveal delay={0.15}>
              <Link
                to="/rentals"
                data-testid="home-view-all-rentals-link"
                className="inline-flex items-center gap-2 rounded-md border border-navy/20 px-5 py-3 font-display text-sm font-bold text-navy transition hover:border-navy hover:bg-navy hover:text-white"
              >
                View Rental Catalogue <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {RENTAL_ITEMS.map((item, i) => (
              <EquipmentCard
                key={item.slug}
                item={item}
                type="rental"
                index={i}
                onEnquire={() => openEnquiry("rental", { equipment: item.name, capacity: item.capacity })}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FEATURED EQUIPMENT FOR SALE ---------- */}
      <section className="bg-white py-24" data-testid="featured-sale-section">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Featured Equipment for Sale"
              title="Equipment, tyres, spares & accessories for sale"
              sub="Enquire for price on any category — our team responds with product details and a quotation on WhatsApp."
            />
            <Reveal delay={0.15}>
              <Link
                to="/sales"
                data-testid="home-view-all-sales-link"
                className="inline-flex items-center gap-2 rounded-md border border-navy/20 px-5 py-3 font-display text-sm font-bold text-navy transition hover:border-navy hover:bg-navy hover:text-white"
              >
                View Sales Catalogue <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SALE_ITEMS.map((item, i) => (
              <EquipmentCard
                key={item.slug}
                item={{ ...item, capacity: item.category }}
                type="sale"
                index={i}
                onEnquire={() => openEnquiry("sale", { product: item.name })}
              />
            ))}
            <Reveal delay={(SALE_ITEMS.length % 3) * 0.08} className="h-full">
              <article
                className="grain flex h-full flex-col justify-between rounded-xl bg-navy p-6"
                data-testid="sale-card-custom-enquiry"
              >
                <div className="relative z-10">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-brand-yellow">
                    Other Requirements
                  </p>
                  <h3 className="mt-3 font-display text-xl font-bold leading-snug text-white">
                    Need something not listed here?
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    Enquire with your requirement — our team will respond with available options
                    and a quotation.
                  </p>
                </div>
                <button
                  onClick={() => openEnquiry("sale")}
                  data-testid="sale-custom-enquiry-button"
                  className="relative z-10 mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand-yellow px-4 py-3 font-display text-sm font-bold text-navy transition hover:bg-brand-yellow-hover"
                >
                  Enquire Now <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- WHY CHOOSE ---------- */}
      <section className="grain relative bg-navy py-24" data-testid="why-choose-section">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            dark
            eyebrow="Why Choose TEJ MHE"
            title="A focused partner for your material handling operations"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {WHY_POINTS.map((p, i) => {
              const Icon = ICONS[p.icon];
              return (
                <Reveal key={p.title} delay={(i % 3) * 0.08} className="h-full">
                  <article
                    className="hatch-light flex h-full gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-6 transition-colors duration-300 hover:border-brand-yellow/40 hover:bg-white/[0.07]"
                    data-testid={`why-point-${i + 1}`}
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-brand-yellow text-navy">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">{p.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{p.desc}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- INDUSTRIES ---------- */}
      <section className="bg-slate-50 py-24" data-testid="industries-section">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Industries We Serve"
            title="Equipment for warehouses, plants, sites and everything between"
            sub="Material handling solutions for businesses that move, store and stack — every day."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind, i) => (
              <Reveal key={ind.slug} delay={(i % 3) * 0.08} className="h-full">
                <article
                  className="group h-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  data-testid={`industry-card-${ind.slug}`}
                >
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={ind.image}
                      alt={ind.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" />
                    <h3 className="absolute bottom-3 left-4 right-4 font-display text-lg font-bold leading-snug text-white">
                      {ind.name}
                    </h3>
                  </div>
                  <p className="p-5 text-sm leading-relaxed text-slate-600">{ind.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="hatch bg-brand-yellow py-20" data-testid="cta-section">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="font-display text-3xl font-black leading-tight tracking-tight text-navy sm:text-4xl">
                  Looking for the Right Material Handling Equipment?
                </h2>
                <p className="mt-3 text-base font-medium leading-relaxed text-navy/75">
                  Whether you need equipment on rent or want to purchase a forklift, TEJ MHE is
                  ready to assist you.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => openEnquiry("rental")}
                  data-testid="home-cta-rental-enquiry-btn"
                  className="inline-flex items-center gap-2 rounded-md bg-navy px-6 py-4 font-display text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-navy-surface"
                >
                  Request Rental Enquiry <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  onClick={() => openEnquiry("sale")}
                  data-testid="home-cta-purchase-enquiry-btn"
                  className="inline-flex items-center gap-2 rounded-md border-2 border-navy px-6 py-3.5 font-display text-sm font-bold text-navy transition-all duration-300 hover:-translate-y-0.5 hover:bg-navy hover:text-white"
                >
                  Enquire for Purchase
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
