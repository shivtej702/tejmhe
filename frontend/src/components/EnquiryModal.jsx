import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Phone } from "lucide-react";
import EnquiryForm from "./EnquiryForm";
import { SITE } from "../config/site";

const TITLES = {
  quick: "Get a Quote",
  rental: "Rental Enquiry",
  sale: "Request a Quotation",
  contact: "Send a Message",
};

export default function EnquiryModal({ open, kind, prefill, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6"
          data-testid="enquiry-modal"
        >
          <div
            className="absolute inset-0 bg-navy-deep/85 backdrop-blur-sm"
            onClick={onClose}
            data-testid="enquiry-modal-backdrop"
            aria-hidden="true"
          />
          <motion.div
            initial={{ y: 48, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 36, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex max-h-[94vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl"
          >
            <div className="flex items-center justify-between gap-4 bg-navy px-5 py-4 sm:px-7">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-yellow">
                  {SITE.brand}
                </p>
                <h2 className="font-display text-xl font-bold text-white" data-testid="enquiry-modal-title">
                  {TITLES[kind] || TITLES.quick}
                </h2>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={SITE.phonePrimaryHref}
                  data-testid="enquiry-modal-phone-link"
                  className="hidden items-center gap-2 font-mono text-xs text-slate-300 transition hover:text-brand-yellow sm:flex"
                >
                  <Phone className="h-3.5 w-3.5" /> {SITE.phonePrimary}
                </a>
                <button
                  onClick={onClose}
                  data-testid="enquiry-modal-close-button"
                  aria-label="Close enquiry form"
                  className="flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-white transition hover:border-brand-yellow hover:text-brand-yellow"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto">
              <EnquiryForm kind={kind} prefill={prefill} onClose={onClose} compact variant="modal" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
