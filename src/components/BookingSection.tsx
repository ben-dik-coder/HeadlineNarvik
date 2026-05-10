"use client";

import { useState } from "react";
import { BOOKING_URL, bookingIntro } from "@/content/site";

const steps = [
  "1. Tjeneste",
  "2. Frisør",
  "3. Tid",
  "4. Detaljer",
];

export function BookingSection() {
  const [open, setOpen] = useState<string | null>("klipp");

  return (
    <section
      id="bestill"
      className="border-t border-white/10 bg-black py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-3xl uppercase text-white sm:text-4xl">
            Bestill time
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            {bookingIntro}
          </p>
        </div>

        <ol className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-4 text-xs font-semibold uppercase tracking-[0.15em] text-muted sm:gap-8 sm:text-sm">
          {steps.map((s) => (
            <li key={s} className="flex items-center gap-2 text-white/90">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
              {s}
            </li>
          ))}
        </ol>

        <div className="mx-auto mt-12 max-w-xl rounded-sm border border-white/15 bg-surface-elevated/80 p-6 sm:p-8">
          <label className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
            Velg kategori
          </label>
          <div className="mt-4 divide-y divide-white/10 border border-white/10">
            {["Klipp", "Farge", "Striper", "Diverse"].map((label) => {
              const id = label.toLowerCase();
              const expanded = open === id;
              return (
                <div key={label}>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-white transition-colors hover:bg-white/5"
                    aria-expanded={expanded}
                    onClick={() => setOpen(expanded ? null : id)}
                  >
                    {label}
                    <span className="text-accent" aria-hidden>
                      {expanded ? "−" : "›"}
                    </span>
                  </button>
                  {expanded ? (
                    <div className="border-t border-white/10 bg-black/40 px-4 py-3 text-sm text-muted">
                      Neste steg gjør du i vår bookingløsning på nett.
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 flex min-h-12 w-full items-center justify-center rounded-sm bg-accent text-sm font-semibold uppercase tracking-wide text-black transition-colors hover:bg-accent-hover"
          >
            Gå til booking
          </a>
        </div>
      </div>
    </section>
  );
}
