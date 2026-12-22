import { useState } from "react";
import { CheckCircle2, ChevronLeft, MessageCircle, Send } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { SITE, waLink, waRentalMessage, waSaleMessage, waContactMessage, waGeneral } from "../config/site";

const PREFIX = {
  rental: "rental-enquiry-form",
  sale: "sale-quotation-form",
  contact: "contact-form",
  quick: "quote-form",
};

const DURATIONS = [
  "Not sure yet",
  "1 – 7 days",
  "1 – 4 weeks",
  "1 – 3 months",
  "3 – 12 months",
  "1 year or more",
];

const EMPTY = {
  name: "",
  company: "",
  mobile: "",
  email: "",
  equipment: "",
  capacity: "",
  duration: "",
  location: "",
  product: "",
  quantity: "",
  subject: "",
  message: "",
  requirements: "",
};

function buildFields(kind, prefill) {
  if (kind === "rental") {
    return { ...EMPTY, ...(prefill || {}) };
  }
  if (kind === "sale") {
    return { ...EMPTY, ...(prefill || {}) };
  }
  return { ...EMPTY, ...(prefill || {}) };
}

function Input({ id, label, error, required = false, children }) {
  return (
    <div className={id === "message" || id === "requirements" ? "sm:col-span-2" : ""}>
      <label htmlFor={`${id}`} className="field-label">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {error && <p className="field-error" data-testid={`${id}-error`}>{error}</p>}
    </div>
  );
}

export default function EnquiryForm({
  kind: initialKind = "rental",
  prefill = null,
  onClose,
  compact = false,
  variant = "",
}) {
  const [kind, setKind] = useState(initialKind);
  const [fields, setFields] = useState(() => buildFields(initialKind, prefill));
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [waUrl, setWaUrl] = useState("");

  const prefix = (PREFIX[kind] || PREFIX.quick) + (variant ? `-${variant}` : "");

  const set = (key) => (e) => {
    const value = e.target.value;
    setFields((f) => ({ ...f, [key]: value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const chooseKind = (k) => {
    setKind(k);
    setFields(buildFields(k, prefill));
    setErrors({});
    setSent(false);
  };

  const validate = () => {
    const er = {};
    if (!fields.name.trim()) er.name = "Please enter your name";
    if (!/^[+]?[0-9][0-9\s-]{8,13}$/.test(fields.mobile.trim()))
      er.mobile = "Enter a valid mobile number";
    if (!/^\S+@\S+\.\S+$/.test(fields.email.trim())) er.email = "Enter a valid email address";
    if (kind === "rental" && !fields.equipment.trim())
      er.equipment = "Please specify the equipment required";
    if (kind === "sale" && !fields.product.trim())
      er.product = "Please specify the product required";
    if (kind === "contact") {
      if (!fields.subject.trim()) er.subject = "Please enter a subject";
      if (!fields.message.trim()) er.message = "Please enter your message";
    }
    return er;
  };

  const buildMessage = () => {
    if (kind === "rental") return waRentalMessage(fields);
    if (kind === "sale") return waSaleMessage(fields);
    return waContactMessage(fields);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    if (Object.keys(er).length > 0) {
      toast.error("Please correct the highlighted fields");
      return;
    }
    const url = waLink(buildMessage());
    setWaUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
    toast.success("WhatsApp opened with your enquiry details");
  };

  if (sent) {
    return (
      <div className={`text-center ${compact ? "px-6 py-10" : "px-6 py-14"}`} data-testid={`${prefix}-success`}>
        <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 18 }}>
          <CheckCircle2 className="mx-auto h-14 w-14 text-green-600" aria-hidden="true" />
        </motion.div>
        <h3 className="mt-4 font-display text-2xl font-bold text-navy">Your enquiry is ready on WhatsApp</h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
          A new tab opened with your enquiry details pre-filled — just press{" "}
          <strong className="text-navy">Send</strong> in WhatsApp and our team will respond with
          available options and a quotation.
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={waUrl || waGeneral()}
            target="_blank"
            rel="noopener noreferrer"
            data-testid={`${prefix}-whatsapp-confirm`}
            className="inline-flex items-center gap-2 rounded-md bg-[#25D366] px-6 py-3 font-display text-sm font-bold text-white transition hover:bg-[#1EB855]"
          >
            <MessageCircle className="h-4 w-4" /> Open WhatsApp Again
          </a>
          {onClose && (
            <button
              onClick={onClose}
              data-testid={`${prefix}-close`}
              className="rounded-md border border-slate-300 px-6 py-3 font-display text-sm font-bold text-navy transition hover:border-navy"
            >
              Close
            </button>
          )}
        </div>
        <p className="mx-auto mt-6 max-w-md font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-slate-400">
          Enquiries are delivered directly to our WhatsApp — this website does not store your
          form details
        </p>
      </div>
    );
  }

  if (kind === "quick") {
    const options = [
      {
        k: "rental",
        title: "Equipment on Rent",
        desc: "Forklifts, stackers, reach trucks & more for short or long-term needs.",
        cls: "hover:border-brand-yellow hover:bg-yellow-50",
        testid: "quick-choose-rental",
      },
      {
        k: "sale",
        title: "Equipment for Sale",
        desc: "Forklifts, pallet trucks, tyres, spare parts & accessories.",
        cls: "hover:border-brand-orange hover:bg-orange-50",
        testid: "quick-choose-sale",
      },
    ];
    return (
      <div className={`px-5 sm:px-7 ${compact ? "py-6" : "py-8"}`} data-testid="quote-chooser">
        <p className="text-sm text-slate-600">What is your enquiry about?</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {options.map((o) => (
            <button
              key={o.k}
              onClick={() => chooseKind(o.k)}
              data-testid={o.testid}
              className={`group rounded-xl border-2 border-slate-200 p-5 text-left transition-all ${o.cls}`}
            >
              <span className="font-display text-lg font-bold text-navy">{o.title}</span>
              <span className="mt-1.5 block text-sm leading-relaxed text-slate-600">{o.desc}</span>
              <span className="mt-3 inline-block font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-amber-600">
                Continue →
              </span>
            </button>
          ))}
        </div>
        <div className="mt-5 border-t border-slate-100 pt-4 text-center">
          <a
            href={waGeneral()}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="quick-general-whatsapp-link"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-slate-500 transition hover:text-[#128C4A]"
          >
            <MessageCircle className="h-4 w-4" /> General enquiry — chat on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  const isRental = kind === "rental";
  const isSale = kind === "sale";
  const isContact = kind === "contact";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      data-testid={`${prefix}`}
      className={`px-5 sm:px-7 ${compact ? "py-6" : "py-8"}`}
    >
      {initialKind === "quick" && (
        <button
          type="button"
          onClick={() => setKind("quick")}
          data-testid="quote-back-button"
          className="mb-4 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-500 transition hover:text-navy"
        >
          <ChevronLeft className="h-3.5 w-3.5" /> Change enquiry type
        </button>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Input id={`${prefix}-name`} label="Customer Name" required error={errors.name}>
          <input
            id={`${prefix}-name`}
            data-testid={`${prefix}-name`}
            className="field-input"
            value={fields.name}
            onChange={set("name")}
            placeholder="Your full name"
            autoComplete="name"
          />
        </Input>

        <Input id={`${prefix}-company`} label="Company Name" error={errors.company}>
          <input
            id={`${prefix}-company`}
            data-testid={`${prefix}-company`}
            className="field-input"
            value={fields.company}
            onChange={set("company")}
            placeholder="Your company"
            autoComplete="organization"
          />
        </Input>

        <Input id={`${prefix}-mobile`} label="Mobile Number" required error={errors.mobile}>
          <input
            id={`${prefix}-mobile`}
            data-testid={`${prefix}-mobile`}
            className="field-input"
            value={fields.mobile}
            onChange={set("mobile")}
            placeholder="+91 98765 43210"
            inputMode="tel"
            autoComplete="tel"
          />
        </Input>

        <Input id={`${prefix}-email`} label="Email Address" required error={errors.email}>
          <input
            id={`${prefix}-email`}
            data-testid={`${prefix}-email`}
            className="field-input"
            value={fields.email}
            onChange={set("email")}
            placeholder="you@company.com"
            inputMode="email"
            autoComplete="email"
          />
        </Input>

        {isRental && (
          <>
            <Input id={`${prefix}-equipment`} label="Equipment Required" required error={errors.equipment}>
              <input
                id={`${prefix}-equipment`}
                data-testid={`${prefix}-equipment`}
                className="field-input"
                value={fields.equipment}
                onChange={set("equipment")}
                placeholder="e.g. Electric Forklift"
              />
            </Input>

            <Input id={`${prefix}-capacity`} label="Required Capacity" error={errors.capacity}>
              <input
                id={`${prefix}-capacity`}
                data-testid={`${prefix}-capacity`}
                className="field-input"
                value={fields.capacity}
                onChange={set("capacity")}
                placeholder="e.g. 2 Ton"
              />
            </Input>

            <Input id={`${prefix}-duration`} label="Rental Duration" error={errors.duration}>
              <select
                id={`${prefix}-duration`}
                data-testid={`${prefix}-duration`}
                className="field-input"
                value={fields.duration}
                onChange={set("duration")}
              >
                <option value="">Select duration</option>
                {DURATIONS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </Input>

            <Input id={`${prefix}-location`} label="Delivery Location" error={errors.location}>
              <input
                id={`${prefix}-location`}
                data-testid={`${prefix}-location`}
                className="field-input"
                value={fields.location}
                onChange={set("location")}
                placeholder="Area / industrial estate, city"
              />
            </Input>
          </>
        )}

        {isSale && (
          <>
            <Input id={`${prefix}-product`} label="Product Required" required error={errors.product}>
              <input
                id={`${prefix}-product`}
                data-testid={`${prefix}-product`}
                className="field-input"
                value={fields.product}
                onChange={set("product")}
                placeholder="e.g. Hand Pallet Truck"
              />
            </Input>

            <Input id={`${prefix}-quantity`} label="Quantity" error={errors.quantity}>
              <input
                id={`${prefix}-quantity`}
                data-testid={`${prefix}-quantity`}
                className="field-input"
                value={fields.quantity}
                onChange={set("quantity")}
                placeholder="e.g. 2 units"
                inputMode="numeric"
              />
            </Input>

            <Input id={`${prefix}-location`} label="Location" error={errors.location}>
              <input
                id={`${prefix}-location`}
                data-testid={`${prefix}-location`}
                className="field-input"
                value={fields.location}
                onChange={set("location")}
                placeholder="Delivery / billing location"
              />
            </Input>
          </>
        )}

        {isContact && (
          <div className="sm:col-span-2">
            <Input id={`${prefix}-subject`} label="Subject" required error={errors.subject}>
              <input
                id={`${prefix}-subject`}
                data-testid={`${prefix}-subject`}
                className="field-input"
                value={fields.subject}
                onChange={set("subject")}
                placeholder="What is this about?"
              />
            </Input>
          </div>
        )}

        {isContact && (
          <div className="sm:col-span-2">
            <Input id={`${prefix}-message`} label="Message" required error={errors.message}>
              <textarea
                id={`${prefix}-message`}
                data-testid={`${prefix}-message`}
                className="field-input min-h-[120px] resize-y"
                value={fields.message}
                onChange={set("message")}
                placeholder="Tell us about your requirement…"
              />
            </Input>
          </div>
        )}

        {(isRental || isSale) && (
          <div className="sm:col-span-2">
            <Input id={`${prefix}-requirements`} label="Additional Requirements" error={errors.requirements}>
              <textarea
                id={`${prefix}-requirements`}
                data-testid={`${prefix}-requirements`}
                className="field-input min-h-[90px] resize-y"
                value={fields.requirements}
                onChange={set("requirements")}
                placeholder="Mast height, operating conditions, attachments, anything else…"
              />
            </Input>
          </div>
        )}
      </div>

      <button
        type="submit"
        data-testid={`${prefix}-submit`}
        className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-md bg-brand-yellow px-6 py-3.5 font-display text-base font-bold text-navy shadow-[0_10px_30px_-10px_rgba(234,179,8,0.7)] transition-all hover:-translate-y-0.5 hover:bg-brand-yellow-hover"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        {isRental && "Submit Rental Enquiry"}
        {isSale && "Request Product Quotation"}
        {isContact && "Send Enquiry"}
      </button>

      <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400">
        Submits via WhatsApp to {SITE.phonePrimary} — no data is stored on this website
      </p>
    </form>
  );
}
