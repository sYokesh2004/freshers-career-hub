import Link from "next/link";
import { footerLinks, primaryNav, siteConfig } from "@/lib/site";

interface SiteShellProps {
  children: React.ReactNode;
}

export function SiteShell({ children }: SiteShellProps) {
  return (
    <div className="min-h-screen text-[15px] text-slate-900">
      <header className="sticky top-0 z-40 border-b border-black/10 bg-[rgba(245,239,227,0.8)] backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-1 px-3 py-2 sm:gap-2 sm:px-4 sm:py-3 md:px-6 md:py-3 lg:px-8 lg:gap-4">
          <Link href="/" className="flex items-center gap-1 font-semibold tracking-tight shrink-0 sm:gap-2 md:gap-3">
            <svg
              className="h-8 w-8 shrink-0 rounded-lg shadow-lg shadow-slate-950/15 ring-1 ring-white/10 sm:h-9 sm:w-9 md:h-10 md:w-10 lg:h-11 lg:w-11 lg:rounded-2xl"
              viewBox="0 0 120 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <rect x="0" y="0" width="120" height="120" rx="24" fill="#0B0F19" />
              <text
                x="50%"
                y="46%"
                textAnchor="middle"
                dominantBaseline="middle"
                fontFamily="Inter, Poppins, Arial, sans-serif"
                fontSize="48"
                fontWeight="700"
                fill="#FFFFFF"
              >
                FH
              </text>
              <rect x="34" y="78" width="52" height="6" rx="3" fill="#00E5BB" />
            </svg>
            <span className="leading-tight">
              <span className="block text-xs sm:text-sm md:text-base">{siteConfig.shortName}</span>
              <span className="block text-[0.6rem] sm:text-[0.65rem] md:text-xs uppercase tracking-[0.15em] sm:tracking-[0.2em] md:tracking-[0.28em] text-slate-500">
                Jobs + Career Growth
              </span>
            </span>
          </Link>
          <nav className="flex flex-wrap items-center justify-end gap-0.5 sm:gap-1 md:gap-2 lg:gap-2">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-1.5 py-0.5 text-[0.65rem] font-medium text-slate-700 transition hover:bg-white/80 hover:text-slate-950 active:bg-slate-100 sm:px-2 sm:py-1 sm:text-xs md:px-3 md:py-1.5 md:text-sm lg:px-4 lg:py-2 lg:text-base"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <footer className="border-t border-black/10 bg-[rgba(255,255,255,0.62)]">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
              {siteConfig.name}
            </p>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              A career platform for Indian freshers focused on trust, search visibility, and real utility.
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.24em] text-slate-400">
              All rights reserved.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm font-medium text-slate-600">
            {footerLinks.map((link) => (
              <Link key={link.href} href={link.href} className="transition hover:text-slate-950">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-3xl">
      {eyebrow ? (
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-teal-700">{eyebrow}</p>
      ) : null}
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}

export function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-teal-950/10 bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-teal-900">
      {children}
    </span>
  );
}

export function Card({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <article className="glass rounded-[1.75rem] p-6">
      <h3 className="text-xl font-semibold tracking-tight text-slate-950">{title}</h3>
      {description ? <p className="mt-3 leading-7 text-slate-600">{description}</p> : null}
      {children ? <div className="mt-5">{children}</div> : null}
    </article>
  );
}