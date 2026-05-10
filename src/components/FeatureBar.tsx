import { features } from "@/content/site";

function IconScissors() {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" aria-hidden>
      <path
        d="M8.5 5.5 14 11M8.5 18.5 14 13M14 11l5.5-5.5M14 13l5.5 5.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="6" cy="5.5" r="2" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="6" cy="18.5" r="2" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function IconBottle() {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" aria-hidden>
      <path
        d="M9 3h6v3l-1 2v9a2 2 0 0 1-2 2h0a2 2 0 0 1-2-2V8L9 6V3Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M9 6h6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconStar() {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" aria-hidden>
      <path
        d="M12 3.5 14.2 9l5.8.4-4.5 3.5 1.4 5.6L12 15.9 6.1 18.5l1.4-5.6L3 9.4 8.8 9 12 3.5Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconHeart() {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" aria-hidden>
      <path
        d="M12 20s-7-4.35-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.65-7 10-7 10Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const icons = [IconScissors, IconBottle, IconStar, IconHeart];

export function FeatureBar() {
  return (
    <div className="border-t border-white/10 bg-black">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:gap-8 lg:px-10 lg:py-14">
        {features.map((f, i) => {
          const Icon = icons[i] ?? IconStar;
          return (
            <div
              key={f.title}
              className="flex gap-4 border-white/10 sm:border-l sm:pl-6 first:sm:border-l-0 first:sm:pl-0 lg:block lg:border-l lg:border-white/10 lg:pl-8 first:lg:border-l-0 first:lg:pl-0"
            >
              <div className="shrink-0 text-accent">
                <Icon />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  {f.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/85">
                  {f.body}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
