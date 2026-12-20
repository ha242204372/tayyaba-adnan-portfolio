import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  ChevronDown,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  Layers,
  ShieldCheck,
} from "lucide-react";

const ICON_MAP = {
  Layers,
  Activity,
  Code2,
  Database,
  Cpu,
  ShieldCheck,
};

const EXPANDABLE_SOLUTIONS = [
  {
    id: "sol-1",
    title: "01. VizMedCare 360° CareFlow & Hospital Operating System (50–500 Beds)",
    domain: "vizmedcare.com",
    url: "https://vizmedcare.com/",
    summary:
      "1-Window Hospital Operating System connecting Front Desk, Clinical & IPD, Diagnostics, Pharmacy, Finance, Administration, Gemini AI Hub (SOAP Copilot & ICD-10), and Patient Portal with Native Bio-Med Desk.",
    deliverables: [
      "CareFlow Engine: Journey Ribbon, Responsibility Queue, Safety Rail & Evidence Drawer",
      "PHC / MSDS 10 Functional Areas Evidence Mapping & HSE / Green Hospital Workflows",
      "Corporate Panel, Concession & Multi-Branch Hospital Billing Controls",
    ],
  },
  {
    id: "sol-2",
    title: "02. VizPharma 360° Cold-Chain ERP, POS & Overseas 'Send Care Home'",
    domain: "vizpharma.com",
    url: "https://vizpharma.com/",
    summary:
      "DRAP-licensed digital pharmacy & multi-branch Cloud OS featuring validated 2°C–8°C cold-chain delivery, FEFO batch/expiry control, FBR POS QR invoicing, and cross-border 'Send Care Home' (pay in SAR, AED, or USD).",
    deliverables: [
      "Zero Expired Dispatches: Real-time FEFO picking & 5-minute cold-chain temperature telemetry",
      "Overseas Family Care Packs (Riyadh/Dubai/London/USA → Pakistan with photo proof)",
      "30/60/90-Day Chronic Care Auto-Refill & B2B Institutional Wholesale (15–45 day credit)",
    ],
  },
  {
    id: "sol-3",
    title: "03. Custom Full-Stack .NET, FHIR/HL7 APIs & SaaS / PaaS / IaaS Cloud",
    domain: "viztechsol.com",
    url: "https://viztechsol.com/",
    summary:
      "20+ years of full-lifecycle C#, ASP.NET MVC, Web Forms, VB.NET, Angular, SQL Server & Oracle engineering—combined with VizTech Solutions' SaaS, PaaS, and IaaS cloud foundations.",
    deliverables: [
      "Custom Web & Enterprise MIS (HISDU Biometric Attendance, HRMIS, Medicine Inventory, ADP & GMP)",
      "FHIR / HL7 Healthcare Interoperability & Legacy ERP Modernization",
      "Saudi Binladin Group (KSA) & World Call Telecom-grade multi-site enterprise reliability",
    ],
  },
  {
    id: "sol-4",
    title: "04. IBM Maximo 7.6 / MAS Center of Excellence & Enterprise BI",
    domain: "vizprosolutions.com",
    url: "https://vizprosolutions.com/#top",
    summary:
      "Led with IBM Champion Adnan Sheeraz—delivering IBM Maximo 7.6 support, Maximo Application Suite (MAS) migrations, OpenShift/AppPoints sizing, and VizCatalyst / Power BI / Cognos / Tableau / Crystal analytics.",
    deliverables: [
      "Medical & Industrial Asset Registry (CT, MRI, Ventilators, Dialysis, Chillers & Plant)",
      "Risk-Based PM vs AEM Maintenance Scheduling & FDA 21 CFR Part 11 Calibration Trails",
      "JCI, ECRI, ISO 55000, KSA PDPL/NPHIES & UAE Health ICT Compliance Architecture",
    ],
  },
];

export default function Services({ items = [] }) {
  const [openId, setOpenId] = useState("sol-1");

  return (
    <section
      id="services-section"
      className="bg-secondary/60 py-20 sm:py-24 border-y border-border"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Header: "Engineering Capabilities & Specialized Services" + "What We Offer" */}
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <div className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-primary">
            ENGINEERING CAPABILITIES &amp; VIZPRO SOLUTIONS SUITE
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
            What We Offer
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground pt-1">
            Mission-critical software engineering, turnkey hospital/clinic/pharmacy platforms, and IBM Maximo enterprise asset management.
          </p>
        </div>

        {/* 5 Bento-Style Soft-Curved Cards (Numbered 01 to 05) */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {items.map((svc, idx) => {
            const IconComponent = ICON_MAP[svc.icon] || Code2;
            return (
              <motion.div
                key={svc.num || idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                whileHover={{ y: -8 }}
                className="group flex flex-col justify-between rounded-[2rem] border border-border bg-card p-6 shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all hover:border-primary/50"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-extrabold text-primary">
                      {svc.num}
                    </span>
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary text-primary group-hover:bg-primary group-hover:text-primary-foreground transition">
                      <IconComponent className="h-5 w-5" />
                    </div>
                  </div>

                  <h3 className="font-display text-lg font-bold text-foreground leading-snug">
                    {svc.title}
                  </h3>

                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {svc.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-border/70 flex items-center justify-between text-[11px] font-mono font-bold text-primary">
                  <span>VIZPRO SUITE</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Section 8: Interactive Expandable Services & Solutions List */}
        <div className="space-y-4 pt-4">
          <div className="font-mono text-xs font-extrabold uppercase tracking-wider text-primary">
            INTERACTIVE EXPANDABLE SOLUTIONS ARCHITECTURE (CLICK TO EXPAND)
          </div>

          <div className="space-y-3">
            {EXPANDABLE_SOLUTIONS.map((sol) => {
              const isOpen = openId === sol.id;
              return (
                <div
                  key={sol.id}
                  className={`overflow-hidden rounded-3xl border transition-all ${
                    isOpen
                      ? "border-primary bg-card shadow-[0_10px_35px_rgba(16,185,129,0.12)]"
                      : "border-border bg-card/80 hover:border-primary/40"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? "" : sol.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-display text-base sm:text-lg font-extrabold text-foreground">
                        {sol.title}
                      </span>
                      <span className="rounded-full border border-primary/30 bg-secondary px-3 py-0.5 font-mono text-[11px] font-bold text-primary">
                        {sol.domain}
                      </span>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 text-primary transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="border-t border-border px-6 pb-6 pt-4 space-y-4"
                      >
                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                          {sol.summary}
                        </p>
                        <div className="grid gap-2 sm:grid-cols-3">
                          {sol.deliverables.map((d) => (
                            <div
                              key={d}
                              className="rounded-2xl border border-border bg-secondary/60 p-3 text-xs font-semibold text-foreground"
                            >
                              • {d}
                            </div>
                          ))}
                        </div>
                        <div>
                          <a
                            href={sol.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-extrabold text-primary-foreground hover:opacity-90 transition"
                          >
                            Open {sol.domain}
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}