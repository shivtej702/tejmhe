import { Link } from "react-router-dom";
import { ArrowRight, Phone, Mail, MapPin, User, FileText, MessageCircle, ArrowUpRight } from "lucide-react";
import Seo from "../components/Seo";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { SITE, waGeneral, mapsDirections } from "../config/site";
import { SERVICES, INDUSTRIES, ABOUT_IMAGES, WORKSHOP_IMAGES } from "../data/content";

export default function About() {
  return (
    <>
      <Seo
        title="About TEJ MHE | TEJ SALES AND SERVICES — Material Handling Equipment, Pune"
        description="About TEJ MHE, operated by TEJ SALES AND SERVICES — material handling equipment solutions through rental and sales services for warehouses, manufacturing, logistics and industrial businesses in Pune."
      />

      <section className="grain relative overflow-hidden bg-navy py-20 lg:py-24" data-testid="about-hero">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="flex items-center gap-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-brand-yellow">
              <span className="inline-block h-2 w-2 rotate-45 bg-brand-yellow" aria-hidden="true" />
              About Us
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-black leading-[1.1] tracking-tight text-white sm:text-5xl">
              About TEJ MHE — Your Material Handling <span className="text-brand-yellow">Equipment Partner</span>
            </h1>
          </Reveal>
        </div>
      </section>

      {/* Company introduction */}
      <section className="bg-white py-20 lg:py-24" data-testid="about-intro">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <p className="flex items-center gap-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-amber-600">
              <span className="inline-block h-2 w-2 rotate-45 bg-brand-yellow" aria-hidden="true" />
              Company Introduction
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              {SITE.legalName}
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
              <p>
                TEJ MHE, operated by TEJ SALES AND SERVICES, focuses on providing material
                handling equipment solutions through rental and sales services.
              </p>
              <p>
                We offer equipment options for warehouses, manufacturing facilities, logistics
                operations, and other industrial businesses.
              </p>
              <p>
                Our objective is to help businesses identify suitable material handling equipment
                for their operational requirements through a comprehensive range of rental and
                purchase solutions.
              </p>
              <p>
                From forklifts and stackers to pallet trucks and forklift-related materials, TEJ
                MHE aims to make equipment sourcing easier for industrial customers.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="relative">
              <div className="overflow-hidden rounded-2xl shadow-xl">
                <img
                  src={ABOUT_IMAGES.main}
                  alt={ABOUT_IMAGES.mainAlt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover sm:aspect-[4/3]"
                />
              </div>
              <p className="absolute bottom-4 right-4 rounded bg-navy/85 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-brand-yellow backdrop-blur-sm">
                Real photo — TEJ MHE
              </p>
              <div className="absolute -bottom-8 -left-4 hidden w-48 overflow-hidden rounded-xl border-4 border-white shadow-xl sm:block lg:-left-8">
                <img
                  src={ABOUT_IMAGES.secondary}
                  alt={ABOUT_IMAGES.secondaryAlt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <span
                className="absolute -right-3 -top-3 h-16 w-16 rounded-xl bg-brand-yellow [clip-path:polygon(100%_0,100%_100%,0_100%)]"
                aria-hidden="true"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Workshop gallery */}
      <section className="grain relative bg-navy py-20 lg:py-24" data-testid="about-workshop">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            dark
            eyebrow="From Our Work"
            title="Hands-on with real machines"
            sub="Real photographs from our equipment and service work — forklifts, motors, controllers and heavy components."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
            {WORKSHOP_IMAGES.map((img, i) => (
              <Reveal
                key={img.slug}
                delay={i * 0.08}
                className={img.wide ? "sm:col-span-2 lg:row-span-2" : i === 3 ? "lg:col-span-2" : ""}
              >
                <figure
                  className="group relative h-full min-h-[260px] overflow-hidden rounded-xl border border-white/10"
                  data-testid={`workshop-photo-${img.slug}`}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-transparent to-transparent" />
                  <figcaption className="absolute bottom-4 left-4 right-4 flex items-center gap-2 font-display text-base font-bold text-white">
                    <span className="inline-block h-2 w-2 rotate-45 bg-brand-yellow" aria-hidden="true" />
                    {img.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Rental & Sales solutions */}
      <section className="border-t border-slate-200 bg-slate-50 py-20 lg:py-24" data-testid="about-solutions">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Services"
            title="Rental solutions & sales solutions"
            sub="Two ways to get the equipment your operation needs — flexible hiring or outright purchase."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {SERVICES.map((s, i) => (
              <Reveal key={s.id} delay={i * 0.1} className="h-full">
                <article
                  className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  data-testid={`about-solution-${s.id}`}
                >
                  <p
                    className={`w-fit rounded px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] ${
                      s.accent === "yellow" ? "bg-brand-yellow text-navy" : "bg-brand-orange text-white"
                    }`}
                  >
                    {s.badge}
                  </p>
                  <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-navy">
                    {s.id === "rental" ? "Rental Solutions" : "Sales Solutions"}
                  </h3>
                  <p className="mt-3 flex-1 text-base leading-relaxed text-slate-600">
                    {s.description}
                  </p>
                  <Link
                    to={s.to}
                    data-testid={`about-solution-${s.id}-link`}
                    className="mt-6 inline-flex w-fit items-center gap-2 rounded-md bg-navy px-5 py-3 font-display text-sm font-bold text-white transition-all hover:gap-3 hover:bg-navy-surface"
                  >
                    {s.cta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="bg-white py-20 lg:py-24" data-testid="about-industries">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Industries We Serve"
            title="Equipment for every industrial operation"
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind, i) => (
              <Reveal key={ind.slug} delay={(i % 3) * 0.06} className="h-full">
                <div
                  className="flex h-full items-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5 transition-colors hover:border-brand-yellow/60 hover:bg-yellow-50/50"
                  data-testid={`about-industry-${ind.slug}`}
                >
                  <span className="font-mono text-sm font-bold text-brand-yellow">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-navy">{ind.name}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{ind.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact information */}
      <section className="grain relative bg-navy py-20 lg:py-24" data-testid="about-contact">
        <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <p className="flex items-center gap-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-brand-yellow">
              <span className="inline-block h-2 w-2 rotate-45 bg-brand-yellow" aria-hidden="true" />
              Contact Information
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Talk to TEJ MHE about your equipment requirement
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-slate-400">
              Call, email or message us on WhatsApp — we will help you identify the right
              equipment and share a quotation.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={waGeneral()}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="about-whatsapp-link"
                className="inline-flex items-center gap-2 rounded-md bg-[#25D366] px-6 py-3.5 font-display text-sm font-bold text-white transition hover:bg-[#1EB855]"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp Enquiry
              </a>
              <Link
                to="/contact"
                data-testid="about-contact-page-link"
                className="inline-flex items-center gap-2 rounded-md border border-white/25 px-6 py-3.5 font-display text-sm font-bold text-white transition hover:border-brand-yellow hover:text-brand-yellow"
              >
                Contact Page <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="space-y-5 rounded-2xl border border-white/10 bg-white/[0.04] p-8 text-white">
              <li className="flex gap-4">
                <User className="mt-1 h-5 w-5 shrink-0 text-brand-yellow" aria-hidden="true" />
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">Contact Person</span>
                  <span className="mt-1 block font-display text-lg font-bold">{SITE.contactPerson}</span>
                </span>
              </li>
              <li className="flex gap-4">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-brand-yellow" aria-hidden="true" />
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">Phone</span>
                  <a href={SITE.phonePrimaryHref} data-testid="about-phone-primary" className="mt-1 block font-display text-lg font-bold transition hover:text-brand-yellow">
                    {SITE.phonePrimary}
                  </a>
                  <a href={SITE.phoneAdditionalHref} data-testid="about-phone-additional" className="mt-0.5 block font-display text-base font-bold text-slate-300 transition hover:text-brand-yellow">
                    {SITE.phoneAdditional}
                  </a>
                </span>
              </li>
              <li className="flex gap-4">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-brand-yellow" aria-hidden="true" />
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">Email</span>
                  <a href={`mailto:${SITE.email}`} data-testid="about-email-link" className="mt-1 block break-all font-display text-lg font-bold transition hover:text-brand-yellow">
                    {SITE.email}
                  </a>
                </span>
              </li>
              <li className="flex gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-brand-yellow" aria-hidden="true" />
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">Business Address</span>
                  <span className="mt-1 block text-sm leading-relaxed text-slate-300">{SITE.address}</span>
                  <a
                    href={mapsDirections}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="about-directions-link"
                    className="mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-brand-yellow transition hover:text-white"
                  >
                    Open in Google Maps <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </span>
              </li>
              <li className="flex gap-4">
                <FileText className="mt-1 h-5 w-5 shrink-0 text-brand-yellow" aria-hidden="true" />
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">GSTIN</span>
                  <span className="mt-1 block font-mono text-base font-bold tracking-wider text-white" data-testid="about-gstin">
                    {SITE.gstin}
                  </span>
                </span>
              </li>
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
