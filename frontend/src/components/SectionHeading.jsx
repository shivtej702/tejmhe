import Reveal from "./Reveal";

export default function SectionHeading({ eyebrow, title, sub, dark = false, align = "left" }) {
  const alignCls = align === "center" ? "text-center items-center" : "text-left items-start";
  return (
    <Reveal className={`flex flex-col gap-4 ${alignCls}`}>
      <p className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-amber-600">
        <span className="inline-block h-2 w-2 rotate-45 bg-brand-yellow" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        className={`max-w-3xl font-display text-2xl font-bold leading-snug tracking-tight sm:text-3xl lg:text-4xl ${
          dark ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {sub && (
        <p className={`max-w-2xl text-base leading-relaxed ${dark ? "text-slate-300" : "text-slate-600"}`}>
          {sub}
        </p>
      )}
    </Reveal>
  );
}
