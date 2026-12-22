import { Phone, Mail, MapPin, User, Building, MessageCircle, ArrowUpRight } from "lucide-react";
import Seo from "../components/Seo";
import Reveal from "../components/Reveal";
import EnquiryForm from "../components/EnquiryForm";
import { SITE, waGeneral, mapsDirections, mapsEmbed } from "../config/site";

const OFFICE_PHOTO =
  "https://customer-assets-wrfwihn1.emergentagent.net/job_tejmhe-equipment--206yili6/artifacts/2484b8d3f2471520_Building.jpeg";

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact TEJ MHE | Forklift Rental & Sales Enquiries, Pune"
        description="Contact TEJ MHE (TEJ SALES AND SERVICES), Pimple Gurav, Pune — call +91 9175425585, WhatsApp or email for forklift rental, equipment sales, tyres and spare parts enquiries."
      />

      <section className="grain relative overflow-hidden bg-navy py-20 lg:py-24" data-testid="contact-hero">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="flex items-center gap-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-brand-yellow">
              <span className="inline-block h-2 w-2 rotate-45 bg-brand-yellow" aria-hidden="true" />
              Contact Us
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl">
              Let's talk about your <span className="text-brand-yellow">equipment requirement</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
              Call, WhatsApp, email or visit us — the TEJ MHE team is ready to help with rental
              and purchase enquiries.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-slate-50 py-20 lg:py-24" data-testid="contact-main">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.35fr] lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm" data-testid="contact-details-card">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                  Company
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-navy">{SITE.brand}</h2>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
                  {SITE.legalName}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-600" data-testid="contact-gstin">
                  GSTIN: <span className="font-semibold text-navy">{SITE.gstin}</span>
                </p>

                <ul className="mt-7 space-y-5 text-sm">
                  <li className="flex gap-4">
                    <User className="mt-0.5 h-5 w-5 shrink-0 text-brand-yellow" aria-hidden="true" />
                    <span>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                        Contact Person
                      </span>
                      <span className="mt-1 block font-display text-base font-bold text-navy">
                        {SITE.contactPerson}
                      </span>
                    </span>
                  </li>
                  <li className="flex gap-4">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-yellow" aria-hidden="true" />
                    <span>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                        Phone
                      </span>
                      <a
                        href={SITE.phonePrimaryHref}
                        data-testid="contact-phone-primary"
                        className="mt-1 block font-display text-base font-bold text-navy transition hover:text-amber-600"
                      >
                        {SITE.phonePrimary}
                      </a>
                      <a
                        href={SITE.phoneAdditionalHref}
                        data-testid="contact-phone-additional"
                        className="mt-0.5 block font-display text-base font-bold text-navy transition hover:text-amber-600"
                      >
                        {SITE.phoneAdditional}
                      </a>
                    </span>
                  </li>
                  <li className="flex gap-4">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-yellow" aria-hidden="true" />
                    <span>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                        Email
                      </span>
                      <a
                        href={`mailto:${SITE.email}`}
                        data-testid="contact-email-link"
                        className="mt-1 block break-all font-display text-base font-bold text-navy transition hover:text-amber-600"
                      >
                        {SITE.email}
                      </a>
                    </span>
                  </li>
                  <li className="flex gap-4">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-yellow" aria-hidden="true" />
                    <span>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                        Business Address
                      </span>
                      <span className="mt-1 block leading-relaxed text-slate-600">
                        {SITE.address}
                      </span>
                    </span>
                  </li>
                  <li className="flex gap-4">
                    <Building className="mt-0.5 h-5 w-5 shrink-0 text-brand-yellow" aria-hidden="true" />
                    <span>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                        Industry
                      </span>
                      <span className="mt-1 block leading-relaxed text-slate-600">
                        Material Handling Equipment — Rental, Sales and Services
                      </span>
                    </span>
                  </li>
                </ul>

                <div className="mt-8 grid grid-cols-2 gap-3">
                  <a
                    href={waGeneral()}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="contact-whatsapp-link"
                    className="col-span-2 inline-flex items-center justify-center gap-2 rounded-md bg-[#25D366] px-5 py-3.5 font-display text-sm font-bold text-white transition hover:bg-[#1EB855]"
                  >
                    <MessageCircle className="h-4 w-4" /> WhatsApp Enquiry
                  </a>
                  <a
                    href={SITE.phonePrimaryHref}
                    data-testid="contact-call-button"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-navy px-4 py-3 font-display text-sm font-bold text-white transition hover:bg-navy-surface"
                  >
                    <Phone className="h-4 w-4" /> Call Now
                  </a>
                  <a
                    href={mapsDirections}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="contact-directions-button"
                    className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-navy px-4 py-3 font-display text-sm font-bold text-navy transition hover:bg-navy hover:text-white"
                  >
                    Directions <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-sm sm:p-4">
              <EnquiryForm kind="contact" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white pb-20 lg:pb-24" data-testid="contact-map-section">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="flex items-center gap-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-amber-600">
                  <span className="inline-block h-2 w-2 rotate-45 bg-brand-yellow" aria-hidden="true" />
                  Find Us
                </p>
                <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-navy sm:text-3xl">
                  {SITE.addressShort}
                </h2>
              </div>
              <a
                href={mapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="contact-map-directions-link"
                className="inline-flex items-center gap-2 rounded-md border border-navy/20 px-5 py-3 font-display text-sm font-bold text-navy transition hover:border-navy hover:bg-navy hover:text-white"
              >
                Open Google Maps <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.6fr)]">
              <figure
                className="group relative h-[460px] overflow-hidden rounded-2xl border border-slate-200 shadow-sm lg:h-[480px]"
                data-testid="contact-office-photo"
              >
                <img
                  src={OFFICE_PHOTO}
                  alt="TEJ MHE office — Shivganesh Building, Netaji Nagar, Pimple Gurav, Pune"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/95 via-navy/20 to-transparent" />
                <figcaption className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-brand-yellow">
                    Our Office
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-white">Shivganesh Building</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">
                    First Floor, Plot No. 374, Line No. 3, Netaji Nagar, Pimple Gurav (Datta Mandir Road)
                  </p>
                </figcaption>
              </figure>
              <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
                <iframe
                  src={mapsEmbed}
                  title="TEJ MHE location — Pimple Gurav, Pune"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[380px] w-full border-0 lg:h-[480px]"
                  data-testid="contact-map-iframe"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
