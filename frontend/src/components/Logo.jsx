import { Link } from "react-router-dom";
import { SITE } from "../config/site";

export function LogoMark({ className = "h-10 w-10" }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="10" fill="#0B192C" />
      <rect x="23" y="7" width="18" height="7" rx="1.5" fill="#EAB308" />
      <rect x="25" y="17" width="4.5" height="24" rx="2.25" fill="#EAB308" />
      <rect x="34.5" y="17" width="4.5" height="24" rx="2.25" fill="#EAB308" />
      <circle cx="12.5" cy="35.5" r="5" fill="none" stroke="#EAB308" strokeWidth="3.2" />
    </svg>
  );
}

export default function Logo({ dark = false, tagline = false, markClass = "h-10 w-10" }) {
  return (
    <span className="flex items-center gap-3">
      {SITE.logoUrl ? (
        <span className="flex h-12 w-[54px] shrink-0 items-center justify-center rounded-md bg-white p-1 shadow-sm">
          <img
            src={SITE.logoUrl}
            alt={`${SITE.brand} — ${SITE.legalName} logo`}
            className="h-full w-full object-contain"
            data-testid="brand-logo-image"
          />
        </span>
      ) : (
        <LogoMark className={markClass} />
      )}
      <span className="leading-none">
        <span className="font-display text-[1.35rem] font-extrabold tracking-tight">
          <span className={dark ? "text-white" : "text-navy"}>TEJ</span>{" "}
          <span className="text-brand-yellow">MHE</span>
        </span>
        {tagline && (
          <span className="mt-1 block font-mono text-[8.5px] uppercase tracking-[0.3em] text-slate-400">
            Material Handling Solutions
          </span>
        )}
      </span>
    </span>
  );
}

export function LogoLink({ dark = false, tagline = false, markClass }) {
  return (
    <Link to="/" data-testid="logo-link" aria-label="TEJ MHE — Home" className="shrink-0">
      <Logo dark={dark} tagline={tagline} markClass={markClass} />
    </Link>
  );
}
