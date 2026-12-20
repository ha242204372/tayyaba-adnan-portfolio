import { useState } from "react";
import { Globe, Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { PROFILE } from "@/data/tayyabaPortfolio";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", company: "", brief: "" });
  const ready = form.name.trim() && form.brief.trim();

  const handleSubmit = (event) => {
    event.preventDefault();
    const message = `Hello Tayyaba, I'm ${form.name}${form.company ? ` from ${form.company}` : ""}. ${form.brief}`;
    window.open(`${PROFILE.contact.whatsappUrl}?text=${encodeURIComponent(message)}`, "_blank", "noreferrer");
  };

  const update = (field) => (event) => setForm((prev) => ({ ...prev, [field]: event.target.value }));

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 rounded-[2rem] border border-border bg-card/70 p-6 sm:p-10 lg:grid-cols-2 lg:gap-12">
          <div className="space-y-6">
            <div className="space-y-3">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
                Executive Contact &amp; WhatsApp Booking
              </span>
              <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl">
                Let&apos;s discuss your healthcare or enterprise roadmap
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Share the scope and I&apos;ll come back with a clear view on architecture, compliance and the
                platform your teams need.
              </p>
            </div>

            <div className="space-y-3 text-sm">
              <a
                href={PROFILE.contact.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-border bg-background/50 px-4 py-3 transition hover:border-primary/50 hover:text-primary"
              >
                <MessageCircle className="h-4 w-4 text-primary" />
                <span className="font-semibold">{PROFILE.contact.phone}</span>
              </a>
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="flex items-center gap-3 rounded-2xl border border-border bg-background/50 px-4 py-3 transition hover:border-primary/50 hover:text-primary"
              >
                <Mail className="h-4 w-4 text-primary" />
                <span className="font-semibold">{PROFILE.contact.email}</span>
              </a>
              <a
                href={PROFILE.contact.website}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-border bg-background/50 px-4 py-3 transition hover:border-primary/50 hover:text-primary"
              >
                <Globe className="h-4 w-4 text-primary" />
                <span className="font-semibold">vizprosolutions.com</span>
              </a>
              <div className="flex items-center gap-3 rounded-2xl border border-border bg-background/50 px-4 py-3 text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                <span>{PROFILE.contact.location}</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 rounded-[1.5rem] border border-border bg-background/40 p-5 sm:p-6">
            <div className="space-y-1.5">
              <label htmlFor="name" className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                Your name
              </label>
              <input
                id="name"
                required
                value={form.name}
                onChange={update("name")}
                className="w-full rounded-xl border border-input bg-card px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="company" className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                Organisation
              </label>
              <input
                id="company"
                value={form.company}
                onChange={update("company")}
                className="w-full rounded-xl border border-input bg-card px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="brief" className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                What do you want to solve?
              </label>
              <textarea
                id="brief"
                required
                rows={4}
                value={form.brief}
                onChange={update("brief")}
                className="w-full resize-none rounded-xl border border-input bg-card px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary"
              />
            </div>
            <button
              type="submit"
              disabled={!ready}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-extrabold text-primary-foreground transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
              Send via WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}