import { useMemo, useState } from "react";
import { Search, MessageCircle, RotateCcw, Phone } from "lucide-react";
import Seo from "../components/Seo";
import Reveal from "../components/Reveal";
import EquipmentCard from "../components/EquipmentCard";
import EnquiryForm from "../components/EnquiryForm";
import { useEnquiry } from "../components/EnquiryProvider";
import { SITE, waGeneral } from "../config/site";
import { RENTAL_ITEMS } from "../data/content";

export default function Rentals() {
  const { openEnquiry } = useEnquiry();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const categories = useMemo(
    () => [{ id: "all", label: "All Equipment" }, ...RENTAL_ITEMS.map((i) => ({ id: i.slug, label: i.name }))],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RENTAL_ITEMS.filter((item) => {
      const inCategory = category === "all" || item.slug === category;
      const inQuery =
        !q ||
        `${item.name} ${item.description} ${item.capacity}`.toLowerCase().includes(q);
      return inCategory && inQuery;
    });
  }, [query, category]);

  return (
    <>
      <Seo
        title="Forklift Rental in Pune | Forklift on Rent — Electric, Diesel, VNA, Reach Trucks | TEJ MHE"
        description="Forklift rental in Pune — electric forklifts (1–5 Ton), diesel forklifts (2–10 Ton), VNA forklifts, stackers, reach trucks and hand pallet trucks on rent. Enquire on WhatsApp for a quick quotation."
      />

      <section className="grain relative overflow-hidden bg-navy py-20 lg:py-24" data-testid="rentals-hero">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="flex items-center gap-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-brand-yellow">
              <span className="inline-block h-2 w-2 rotate-45 bg-brand-yellow" aria-hidden="true" />
              Rental Equipment
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl">
              Material Handling Equipment <span className="text-brand-yellow">on Rent</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
              Forklifts and warehouse equipment for short-term and long-term operational
              requirements. Enquire on any equipment — your enquiry opens directly in WhatsApp.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-slate-50 py-16 lg:py-20" data-testid="rentals-catalogue">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                data-testid="rental-search-input"
                aria-label="Search rental equipment"
                placeholder="Search equipment — e.g. diesel, reach truck…"
                className="field-input pl-11"
              />
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by equipment">
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCategory(c.id)}
                  data-testid={`rental-filter-${c.id}`}
                  className={`rounded-full border px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.1em] transition-all ${
                    category === c.id
                      ? "border-navy bg-navy text-white"
                      : "border-slate-300 bg-white text-slate-600 hover:border-navy hover:text-navy"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item, i) => (
                <EquipmentCard
                  key={item.slug}
                  item={item}
                  type="rental"
                  index={i}
                  onEnquire={() =>
                    openEnquiry("rental", { equipment: item.name, capacity: item.capacity })
                  }
                />
              ))}
            </div>
          ) : (
            <div
              className="mt-10 flex flex-col items-center gap-4 rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center"
              data-testid="rentals-empty-state"
            >
              <p className="font-display text-xl font-bold text-navy">
                No equipment matches your search
              </p>
              <p className="max-w-md text-sm text-slate-600">
                Try a different keyword or filter — or tell us what you need and our team will
                suggest suitable options.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  onClick={() => {
                    setQuery("");
                    setCategory("all");
                  }}
                  data-testid="rentals-reset-filters"
                  className="inline-flex items-center gap-2 rounded-md border border-navy/20 px-5 py-2.5 font-display text-sm font-bold text-navy transition hover:border-navy"
                >
                  <RotateCcw className="h-4 w-4" /> Reset filters
                </button>
                <a
                  href={waGeneral()}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="rentals-empty-whatsapp"
                  className="inline-flex items-center gap-2 rounded-md bg-[#25D366] px-5 py-2.5 font-display text-sm font-bold text-white transition hover:bg-[#1EB855]"
                >
                  <MessageCircle className="h-4 w-4" /> Ask on WhatsApp
                </a>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24" data-testid="rental-enquiry-section">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:px-8">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <p className="flex items-center gap-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-amber-600">
                <span className="inline-block h-2 w-2 rotate-45 bg-brand-yellow" aria-hidden="true" />
                Rental Enquiry
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                Rental Enquiry Form
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600">
                Fill in the details below — your enquiry opens directly in WhatsApp, pre-addressed
                to the TEJ MHE team. We respond with available options and a quotation.
              </p>
              <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5" data-testid="rental-contact-card">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                  Prefer to talk?
                </p>
                <a
                  href={SITE.phonePrimaryHref}
                  data-testid="rental-page-phone-primary"
                  className="mt-2 flex items-center gap-2.5 font-display text-lg font-bold text-navy transition hover:text-amber-600"
                >
                  <Phone className="h-4 w-4 text-brand-yellow" /> {SITE.phonePrimary}
                </a>
                <a
                  href={SITE.phoneAdditionalHref}
                  data-testid="rental-page-phone-additional"
                  className="mt-1 flex items-center gap-2.5 font-display text-base font-bold text-slate-600 transition hover:text-amber-600"
                >
                  <span className="w-4" /> {SITE.phoneAdditional}
                </a>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-sm sm:p-4">
              <EnquiryForm kind="rental" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
