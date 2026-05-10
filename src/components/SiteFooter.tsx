import { contact } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-black py-10 text-center text-xs text-muted">
      <p className="font-heading text-sm tracking-[0.15em] text-white/90">
        HEADLINE · {contact.postal} Narvik
      </p>
      <p className="mt-2">
        {contact.legalName} · Org.nr. {contact.orgNo}
      </p>
    </footer>
  );
}
