"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BOOKING_URL, navLinks } from "@/content/site";

function cn(...c: (string | false | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-10">
        <Link
          href="#hjem"
          className="group shrink-0 text-left focus-visible:outline-offset-4"
          onClick={() => setOpen(false)}
        >
          <p className="font-heading text-xl tracking-[0.2em] text-white transition-opacity group-hover:opacity-90 sm:text-2xl">
            HEADLINE
          </p>
          <p className="text-[0.65rem] font-medium uppercase tracking-[0.28em] text-muted sm:text-xs">
            FRISØR NARVIK
          </p>
        </Link>

        <nav
          className="hidden flex-1 justify-center lg:flex"
          aria-label="Hovedmeny"
        >
          <ul className="flex items-center gap-8 text-xs font-medium uppercase tracking-[0.18em]">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-white/90 transition-colors hover:text-accent"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="relative z-50 flex items-center gap-3">
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-sm bg-accent px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-black transition-colors hover:bg-accent-hover sm:inline-flex sm:px-5"
          >
            Bestill time
          </a>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/20 text-white transition-colors hover:border-accent hover:text-accent lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Åpne meny</span>
            <span className="flex flex-col gap-1.5" aria-hidden>
              <span
                className={cn(
                  "h-0.5 w-6 bg-current transition-transform",
                  open && "translate-y-2 rotate-45",
                )}
              />
              <span
                className={cn(
                  "h-0.5 w-6 bg-current transition-opacity",
                  open && "opacity-0",
                )}
              />
              <span
                className={cn(
                  "h-0.5 w-6 bg-current transition-transform",
                  open && "-translate-y-2 -rotate-45",
                )}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-0 z-40 flex flex-col bg-black/95 px-6 pt-32 transition-opacity lg:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
        aria-hidden={!open}
      >
        <nav aria-label="Mobilmeny">
          <ul className="flex flex-col gap-6 text-lg font-medium uppercase tracking-[0.2em]">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="block border-b border-white/10 py-3 text-white/90 hover:text-accent"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="pt-4">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full min-h-12 items-center justify-center rounded-sm border border-accent bg-transparent px-6 text-sm font-semibold uppercase tracking-wide text-accent transition-colors hover:bg-accent/10"
                onClick={() => setOpen(false)}
              >
                Bestill time
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
