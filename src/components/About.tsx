import Image from "next/image";
import {
  aboutIntro,
  aboutTeamImageAlt,
  aboutTeamImageSrc,
  BOOKING_URL,
  stats,
} from "@/content/site";

export function About() {
  return (
    <section
      id="om-oss"
      className="border-t border-white/10 bg-surface py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-10">
        <div>
          <h2 className="font-heading text-3xl text-white sm:text-4xl lg:text-5xl">
            Om oss
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-white/85 sm:text-base">
            {aboutIntro}
          </p>
          <p className="font-script mt-8 text-4xl text-accent sm:text-5xl">
            Team Headline
          </p>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex min-h-12 items-center justify-center rounded-sm bg-accent px-8 text-sm font-semibold uppercase tracking-wide text-black transition-colors hover:bg-accent-hover"
          >
            Bestill time
          </a>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-white/10">
          <Image
            src={aboutTeamImageSrc}
            alt={aboutTeamImageAlt}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </div>

      <div className="mx-auto mt-16 grid max-w-[1440px] grid-cols-2 gap-6 px-4 sm:mt-20 sm:grid-cols-4 sm:px-6 lg:px-10">
        {stats.map((s) => (
          <div
            key={s.label}
            className="border border-white/10 bg-surface-elevated px-4 py-6 text-center"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              {s.label}
            </p>
            <p className="mt-3 font-heading text-2xl text-white sm:text-3xl">
              {s.value}
            </p>
            <p className="mt-2 text-xs text-muted">{s.sub}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
