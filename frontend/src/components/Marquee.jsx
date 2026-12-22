const ITEMS = [
  "Electric Forklift",
  "Diesel Forklift",
  "VNA Forklift",
  "Stacker",
  "Reach Truck",
  "Hand Pallet Truck",
  "Forklift Tyres",
  "Spare Parts",
  "Accessories",
];

export default function Marquee() {
  return (
    <div
      className="marquee overflow-hidden border-y border-brand-yellow/20 bg-navy py-5"
      data-testid="equipment-marquee"
      aria-label="Equipment categories"
    >
      <div className="marquee-track flex w-max items-center">
        {[...ITEMS, ...ITEMS].map((t, i) => (
          <span key={`${t}-${i}`} className="flex items-center" aria-hidden={i >= ITEMS.length}>
            <span
              className={`whitespace-nowrap font-display text-xl font-extrabold uppercase tracking-wide md:text-2xl ${
                i % 2 === 0 ? "text-white" : "text-outline"
              }`}
            >
              {t}
            </span>
            <span className="mx-8 inline-block h-2.5 w-2.5 shrink-0 rotate-45 bg-brand-yellow" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
