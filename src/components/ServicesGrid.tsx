import Image from "next/image";
import Link from "next/link";
import { services } from "@/content/site";

export function ServicesGrid() {
  return (
    <section
      id="tjenester"
      className="border-t border-white/10 bg-surface-elevated py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl text-white sm:text-4xl">
            Populære tjenester
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            Hos oss er du vår viktigste gjest. Vi tilpasser klipp, farge og
            styling til deg og det du ønsker.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {services.map((s) => (
            <article
              key={s.key}
              className="group flex flex-col overflow-hidden rounded-sm border border-white/10 bg-black/40"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={s.image}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-4 pt-16">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-white">
                    {s.title}
                  </h3>
                </div>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <p className="text-sm leading-relaxed text-white/80">
                  {s.description}
                </p>
                <Link
                  href="#priser"
                  className="mt-auto text-sm font-semibold uppercase tracking-wide text-accent transition-colors hover:text-accent-hover"
                >
                  Les mer →
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="#priser"
            className="inline-flex min-h-12 items-center justify-center rounded-sm border border-white/70 px-8 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:border-accent hover:text-accent"
          >
            Se alle tjenester
          </Link>
        </div>
      </div>
    </section>
  );
}
