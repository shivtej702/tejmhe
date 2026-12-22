import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function EquipmentCard({ item, type, onEnquire, index = 0 }) {
  const isRental = type === "rental";
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-yellow-500/60 hover:shadow-[0_24px_50px_-24px_rgba(11,25,44,0.4)]"
      data-testid={`${isRental ? "rental" : "sale"}-card-${item.slug}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <img
          src={item.image}
          alt={item.alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        {item.capacity && (
          <span className="absolute left-3 top-3 rounded bg-navy/90 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-brand-yellow backdrop-blur-sm">
            {item.capacity}
          </span>
        )}
        <span
          className="absolute bottom-0 right-0 h-8 w-8 bg-brand-yellow [clip-path:polygon(100%_0,100%_100%,0_100%)]"
          aria-hidden="true"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-bold leading-snug text-navy">{item.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{item.description}</p>
        <button
          onClick={() => onEnquire(item)}
          data-testid={`enquire-${isRental ? "rental" : "price"}-${item.slug}`}
          className="mt-4 inline-flex items-center justify-between gap-2 rounded-md border border-navy/15 bg-slate-50 px-4 py-2.5 font-display text-sm font-bold text-navy transition-all duration-300 hover:border-navy hover:bg-navy hover:text-white"
        >
          {isRental ? "Enquire for Rental" : "Enquire for Price"}
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </button>
      </div>
    </motion.article>
  );
}
