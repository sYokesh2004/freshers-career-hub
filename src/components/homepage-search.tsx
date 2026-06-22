"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

export interface HomepageSearchItem {
  title: string;
  description: string;
  href: string;
  group: string;
  tag?: string;
}

const quickQueries = ["Freshers jobs", "Infosys", "Python roadmap", "Interview questions"];

export function HomepageSearch({ items }: { items: HomepageSearchItem[] }) {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return items.slice(0, 6);
    }

    return items
      .filter((item) => {
        const searchableText = [item.title, item.description, item.group, item.tag]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return searchableText.includes(normalizedQuery);
      })
      .slice(0, 6);
  }, [items, query]);

  return (
    <section className="glass rounded-[2rem] p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-teal-700">
            Search hub
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
            Search jobs, companies, guides...
          </h2>
        </div>
        <span className="rounded-full border border-black/10 bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
          Showing {results.length}
        </span>
      </div>

      <label className="mt-5 block">
        <span className="sr-only">Search jobs, companies, guides</span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search jobs, companies, guides..."
          className="w-full rounded-2xl border border-black/10 bg-white/90 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-700/30 focus:bg-white"
        />
      </label>

      <div className="mt-3 flex flex-wrap gap-2">
        {quickQueries.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => setQuery(suggestion)}
            className="rounded-full border border-black/10 bg-white/75 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-teal-700/30 hover:text-teal-800"
          >
            {suggestion}
          </button>
        ))}
      </div>

      <div className="mt-5 space-y-3">
        {results.length ? (
          results.map((item) => (
            <Link
              key={`${item.group}-${item.title}`}
              href={item.href}
              className="block rounded-[1.4rem] border border-black/10 bg-white/75 p-4 transition hover:-translate-y-0.5 hover:bg-white"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-teal-700">
                    {item.group}
                  </p>
                  <span className="mt-1 block text-base font-semibold text-slate-950">
                    {item.title}
                  </span>
                </div>
                {item.tag ? (
                  <span className="rounded-full border border-black/10 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                    {item.tag}
                  </span>
                ) : null}
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
            </Link>
          ))
        ) : (
          <div className="rounded-[1.4rem] border border-dashed border-black/10 bg-white/60 p-4 text-sm leading-6 text-slate-600">
            No exact match yet. Try a broader query or jump straight to the jobs, companies, and
            careers pillars.
          </div>
        )}
      </div>
    </section>
  );
}