import Image from "next/image";
import Link from "next/link";
import {
  BOOKING_URL,
  heroEyebrow,
  heroImageAlt,
  heroImageSrc,
  heroLead,
} from "@/content/site";

export function Hero() {
  return (
    <section
      id="hjem"
      className="relative isolate min-h-[min(100svh,920px)] overflow-hidden bg-black"
    >
      <Image
        src={heroImageSrc}
        alt={heroImageAlt}
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/35 to-black/10"
        aria-hidden
      />
      <div className="relative z-10 mx-auto flex min-h-[min(100svh,920px)] max-w-[1440px] flex-col justify-center px-4 pb-28 pt-24 sm:px-6 sm:pb-32 sm:pt-32 lg:px-10 lg:pb-40 lg:pt-40">
        <h1 className="max-w-3xl font-heading text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
          {heroEyebrow}
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
          {heroLead}
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center rounded-sm bg-accent px-8 text-sm font-semibold uppercase tracking-wide text-black transition-colors hover:bg-accent-hover"
          >
            Bestill time
          </a>
          <Link
            href="#tjenester"
            className="inline-flex min-h-12 items-center justify-center rounded-sm border border-white/80 px-8 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:border-accent hover:text-accent"
          >
            Våre tjenester
          </Link>
        </div>
      </div>
    </section>
  );
}
