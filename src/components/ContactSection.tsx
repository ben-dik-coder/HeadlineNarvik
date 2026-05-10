import type { ReactNode } from "react";
import { contact, openingHours } from "@/content/site";

const MAP_EMBED =
  "https://www.google.com/maps?q=Kongens+gate+22+B,+8514+Narvik&output=embed";

export function ContactSection() {
  return (
    <section
      id="kontakt"
      className="border-t border-white/10 bg-surface-elevated py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <h2 className="text-center font-heading text-3xl text-white sm:text-4xl">
          Kontakt oss
        </h2>

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="space-y-8">
            <ContactRow
              icon={<PinIcon />}
              title="Adresse"
              body={
                <>
                  {contact.addressLine}
                  <br />
                  {contact.postal} Narvik
                </>
              }
            />
            <ContactRow
              icon={<PhoneIcon />}
              title="Telefon"
              body={
                <a
                  href={`tel:${contact.phoneTel}`}
                  className="transition-colors hover:text-accent"
                >
                  {contact.phoneDisplay}
                </a>
              }
            />
            {contact.email ? (
              <ContactRow
                icon={<MailIcon />}
                title="E-post"
                body={
                  <a
                    href={`mailto:${contact.email}`}
                    className="break-all transition-colors hover:text-accent"
                  >
                    {contact.email}
                  </a>
                }
              />
            ) : (
              <p className="text-sm text-muted">
                E-post ikke publisert her ennå — ring gjerne salongen.
              </p>
            )}

            <div>
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                <ClockIcon />
                Åpningstider
              </p>
              <ul className="mt-4 space-y-2 text-sm text-white/85">
                {openingHours.map((o) => (
                  <li key={o.day} className="flex justify-between gap-4">
                    <span className="text-muted">{o.day}</span>
                    <span className="text-right">{o.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative min-h-[320px] overflow-hidden rounded-sm border border-white/10 lg:min-h-[420px]">
            <iframe
              title="Kart — Headline Frisør Narvik"
              src={MAP_EMBED}
              className="absolute inset-0 h-full w-full opacity-90"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <div className="mt-0.5 shrink-0 text-accent">{icon}</div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
          {title}
        </p>
        <div className="mt-1 text-sm leading-relaxed text-white/90">{body}</div>
      </div>
    </div>
  );
}

function PinIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 21s7-4.5 7-11a7 7 0 1 0-14 0c0 6.5 7 11 7 11Z"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6.5 4h3l1.5 4-2 1.2a11 11 0 0 0 5.8 5.8l1.2-2 4 1.5v3a2 2 0 0 1-2 1.1A16 16 0 0 1 6.5 4Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="m3 7 9 6 9-6"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M12 7v6l3 2"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
