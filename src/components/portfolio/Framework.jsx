import { motion } from "framer-motion";
import { PROFILE } from "@/data/tayyabaPortfolio";

export default function Framework() {
  return (
    <section id="framework" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3">
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
            Delivery Framework
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-foreground sm:text-5xl">
            From blueprint to production
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROFILE.framework.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
              className="relative rounded-[1.75rem] border border-border bg-card/70 p-6"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-primary/35 bg-primary/12 font-mono text-sm font-extrabold text-primary">
                {step.step}
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-foreground">{step.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">{step.description}</p>
              {index < PROFILE.framework.length - 1 && (
                <span aria-hidden="true" className="absolute -right-2.5 top-1/2 hidden h-px w-5 bg-primary/40 lg:block" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}