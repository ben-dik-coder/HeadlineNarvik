"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { priceCategories } from "@/content/priser";

export function PriceSection() {
  const [tab, setTab] = useState(priceCategories[0]?.id ?? "klipp");

  const active = useMemo(
    () => priceCategories.find((c) => c.id === tab) ?? priceCategories[0],
    [tab],
  );

  return (
    <section
      id="priser"
      className="border-t border-white/10 bg-surface-elevated py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl text-white sm:text-4xl">Priser</h2>
          <p className="mt-4 text-sm text-muted sm:text-base">
            Oppdatert prisliste fra salongen legges inn her. Inntil videre: se
            timebestilling eller ring oss.
          </p>
        </div>

        <div
          className="mt-10 flex flex-wrap justify-center gap-2 border-b border-white/10 pb-4 sm:gap-6"
          role="tablist"
          aria-label="Priskategorier"
        >
          {priceCategories.map((c) => {
            const selected = c.id === tab;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={selected}
                className={`relative px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition-colors sm:px-4 ${
                  selected ? "text-white" : "text-muted hover:text-white"
                }`}
                onClick={() => setTab(c.id)}
              >
                {c.label}
                {selected ? (
                  <span className="absolute inset-x-2 -bottom-4 h-0.5 bg-accent sm:inset-x-4" />
                ) : null}
              </button>
            );
          })}
        </div>

        <ul className="mx-auto mt-10 max-w-3xl divide-y divide-white/10 border border-white/10 bg-black/30">
          {active?.items.map((item) => (
            <li
              key={item.name}
              className="flex flex-col gap-1 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
            >
              <span className="text-sm text-white/90">{item.name}</span>
              <span className="shrink-0 text-sm font-medium text-accent sm:text-right">
                {item.price ?? "—"}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex justify-center">
          <Link
            href="#priser"
            className="inline-flex min-h-12 items-center justify-center rounded-sm border border-white/70 px-8 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:border-accent hover:text-accent"
          >
            Se alle priser
          </Link>
        </div>
      </div>
    </section>
  );
}
