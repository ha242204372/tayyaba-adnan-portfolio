import { motion } from "framer-motion";
import { Activity, Code2, Database, Layers, ShieldCheck } from "lucide-react";
import { PROFILE } from "@/data/tayyabaPortfolio";

const ICONS = { Activity, Code2, Database, Layers, ShieldCheck };

export default function Offerings() {
  return (
    <section id="offerings" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3">
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
            Business Portfolio
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-foreground sm:text-5xl">
            What we offer
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Five delivery lines covering hospital platforms, pharmacy cold-chain ERP, custom engineering,
            enterprise asset management and executive analytics.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROFILE.offerings.map((offer, index) => {
            const Icon = ICONS[offer.icon] ?? Code2;
            return (
              <motion.article
                key={offer.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="flex flex-col rounded-[1.75rem] border border-border bg-card/80 p-6 transition hover:border-primary/45"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-extrabold text-primary">{offer.num}</span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/12 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold leading-snug text-foreground">
                  {offer.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{offer.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}