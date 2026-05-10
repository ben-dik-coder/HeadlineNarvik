"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { contact, galleryItems, type GalleryTag } from "@/content/site";

const filters: { id: GalleryTag; label: string }[] = [
  { id: "alle", label: "ALLE" },
  { id: "klipp", label: "KLIPP" },
  { id: "farge", label: "FARGE" },
  { id: "striper", label: "STRIPER" },
  { id: "styling", label: "STYLING" },
];

export function GallerySection() {
  const [filter, setFilter] = useState<GalleryTag>("alle");

  const visible = useMemo(() => {
    if (filter === "alle") return galleryItems;
    return galleryItems.filter((g) => g.tag === filter);
  }, [filter]);

  const instagram = contact.instagramUrl;

  return (
    <section
      id="galleri"
      className="border-t border-white/10 bg-surface py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl text-white sm:text-4xl">
            Galleri
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            La deg inspirere av utvalgte arbeider fra salongen.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-2 sm:gap-3">
          {filters.map((f) => {
            const active = f.id === filter;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition-colors ${
                  active
                    ? "bg-accent text-black"
                    : "border border-white/25 text-white hover:border-accent hover:text-accent"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:mx-auto lg:max-w-4xl lg:grid-cols-3">
          {visible.length === 0 ? (
            <p className="col-span-2 py-12 text-center text-sm text-muted lg:col-span-3">
              Ingen bilder i denne kategorien ennå.
            </p>
          ) : (
            visible.map((g, i) => (
              <div
                key={`${g.src}-${i}`}
                className="relative aspect-square overflow-hidden rounded-sm border border-white/10"
              >
                <Image
                  src={g.src}
                  alt={g.alt}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                  sizes="(max-width: 1024px) 50vw, 33vw"
                />
              </div>
            ))
          )}
        </div>

        <div className="mt-12 flex justify-center">
          {instagram ? (
            <a
              href={instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-white/70 px-8 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:border-accent hover:text-accent"
            >
              <InstagramGlyph />
              Følg oss på Instagram
            </a>
          ) : (
            <p className="max-w-md text-center text-sm text-muted">
              Instagram-lenke legges inn når den er bekreftet fra salongen.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

function InstagramGlyph() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      className="text-current"
      aria-hidden
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}
