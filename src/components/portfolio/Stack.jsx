import { CheckCircle2 } from "lucide-react";
import { PROFILE } from "@/data/tayyabaPortfolio";

export default function Stack() {
  return (
    <section id="stack" className="border-y border-border bg-secondary/40 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3">
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
            Technical Proficiency
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-foreground sm:text-5xl">
            Core engineering stack
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {PROFILE.radar.map((group) => (
            <div key={group.category} className="space-y-4 rounded-[1.75rem] border border-border bg-card/80 p-6">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-primary">
                {group.category}
              </p>
              <ul className="space-y-3">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs font-semibold text-foreground sm:text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROFILE.stack.map((group) => (
            <div key={group.group} className="rounded-2xl border border-border bg-background/40 p-5">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                {group.group}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-border px-2.5 py-1 text-[11px] font-semibold text-foreground/85"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}