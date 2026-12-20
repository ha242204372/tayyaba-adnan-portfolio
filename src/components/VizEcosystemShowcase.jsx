import { useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  Award,
  Building2,
  CheckCircle2,
  Cloud,
  ExternalLink,
  Globe,
  ShieldCheck,
  Sparkles,
  ThermometerSnowflake,
} from "lucide-react";

const LIVE_VENTURES = [
  {
    id: "vizpro",
    badge: "COMMERCIAL FRONT DOOR · ONE ECOSYSTEM. ZERO SILOS.",
    name: "VizPro Solutions",
    url: "https://vizprosolutions.com/#top",
    domain: "vizprosolutions.com",
    role: "Tayyaba Adnan (Managing Director) · Adnan Sheeraz (IBM Champion)",
    tagline: "Connected Healthcare. Intelligent Assets. One Accountable Team.",
    summary:
      "Unites specialized hospital, pharmacy, and clinic software (VizMedCare 360°, VizPharma 360°, VizSehat, VizCatalyst) with our IBM Maximo Application Suite (MAS) Center of Excellence across Pakistan, Saudi Arabia (KSA), and the UAE.",
    kpis: [
      "99.98% Clinical Workflow Uptime",
      "50–500 Bed Hospital Compass",
      "PHC / SHCC / JCI / ECRI Ready",
      "KSA (PDPL & NPHIES) · UAE ICT",
    ],
    highlights: [
      "One Commercial Front Door (vizprosolutions.com) + One Engineering Backbone (viztechsol.com)",
      "VizMedCare Native Bio-Med Desk + Enterprise IBM Maximo MAS (CT, MRI, Ventilators, Dialysis)",
      "PM vs AEM risk-based maintenance scheduling & FDA 21 CFR Part 11 calibration trails",
      "MAS AppPoints & Red Hat OpenShift sizing advisory led by IBM Champion",
    ],
  },
  {
    id: "vizmedcare",
    badge: "HOSPITAL OPERATING SYSTEM · CAREFLOW",
    name: "VizMedCare 360°",
    url: "https://vizmedcare.com/",
    appUrl: "https://app.vizmedcare.com/",
    domain: "vizmedcare.com",
    role: "The Clinical Operating System for Pakistan & Gulf Hospitals",
    tagline: "Five Places. One Patient Record. Connected Care & Accountable Work.",
    summary:
      "One-window hospital operations connecting Front Desk, Clinical & IPD, Diagnostics, Pharmacy, Finance, Administration, Gemini AI Hub, and Patient Portal with PHC/MSDS 10-functional-area evidence readiness and HSE & Green Hospital workflows.",
    kpis: [
      "8 Connected Hospital Workspaces",
      "CareFlow: Journey Ribbon & Safety Rail",
      "Gemini AI Hub (SOAP Copilot & ICD-10)",
      "PHC / MSDS 10 Functional Areas",
    ],
    highlights: [
      "CareFlow Engine: Journey Ribbon, Responsibility Queue, Safety Rail & Evidence Drawer",
      "8 Workspaces: Front Desk, Clinical & IPD, Diagnostics, Pharmacy, Finance, Admin, Gemini AI Hub & Patient Portal",
      "Gemini AI Hub: Symptom Triage, SOAP Copilot (ICD-10), Patient Summary & Rx Safety Review",
      "HSE & Green Hospital: Caregiver PPE, biomedical waste segregation & medical-gas checks",
    ],
  },
  {
    id: "viztechsol",
    badge: "ENGINEERING & CLOUD BACKBONE · FROM VISION TO VIZ",
    name: "VizTech Solutions",
    url: "https://viztechsol.com/",
    domain: "viztechsol.com",
    role: "Software Development, SaaS / PaaS / IaaS, IBM Maximo & Enterprise BI",
    tagline: "Your Software. Your Next Advantage. Build. Connect. Scale.",
    summary:
      "Delivers custom enterprise software (.NET, C#, SQL Server, Oracle, FHIR/HL7 APIs), SaaS/PaaS/IaaS cloud foundations, IBM Maximo 7.6 to MAS migrations, and Business Intelligence across IBM Cognos, Microsoft Power BI, Tableau, and Crystal Reports.",
    kpis: [
      "BUILD · SaaS · PaaS · IaaS",
      "IBM Maximo 7.6 & MAS Migration",
      "Cognos · Power BI · Tableau · Crystal",
      "12 Regulated Industries Served",
    ],
    highlights: [
      "Custom Software & Legacy Modernization: Web & enterprise apps, FHIR/HL7 healthcare interoperability & ERP bridges",
      "IBM Maximo & MAS: Maximo as a Service, MAS upgrades, Managed Support (AMS), configuration & integrations",
      "Business Intelligence: IBM Cognos Analytics, Microsoft Power BI, Tableau, Crystal Reports & Data Warehousing/ETL",
      "12 Industries: Healthcare, Pharma, Oil & Gas, Utilities, Airports, Seaports, Manufacturing, Power & Facilities",
    ],
  },
  {
    id: "vizpharma",
    badge: "DRAP-LICENSED DIGITAL PHARMACY & CLOUD ERP",
    name: "VizPharma 360°",
    url: "https://vizpharma.com/",
    appUrl: "https://app.vizpharma.com/",
    domain: "vizpharma.com",
    role: "Cold-Chain Digital Pharmacy, Send Care Home (SAR/AED/USD) & Pharma OS",
    tagline: "Authentic Medicines Delivered in 45 Minutes. Guaranteed 2°C–8°C Cold-Chain.",
    summary:
      "DRAP-licensed pharmacy & Next.js/PostgreSQL/SQL Cloud OS featuring real-time FEFO batch & expiry tracking, FBR POS QR invoicing, AI prescription checks, 30/60/90-day Chronic Care Auto-Refill, B2B institutional wholesale, and 'Send Care Home' for overseas Pakistanis.",
    kpis: [
      "2°C–8°C Validated Cold-Chain",
      "Zero Expired Deliveries (FEFO OS)",
      "Send Care Home (Pay in SAR/AED/USD)",
      "100% DRAP & FBR POS QR Verified",
    ],
    highlights: [
      "Send Care Back Home: Overseas Pakistanis in KSA (SAR), UAE (AED), UK & USA (USD) order medicines for family in Pakistan with photo proof",
      "VizPharma Cloud OS (app.vizpharma.com): Barcode POS, FEFO batch/expiry control & 5-minute cold-chain telemetry",
      "Asaan 3-Step Order: Snap & upload Rx → Licensed Pharmacist verification & AI check → 45-min tamper-sealed delivery",
      "B2B Institutional Wholesale (15–45 day trade credit + Batch COA) & Chronic Care Auto-Refill (10% off)",
    ],
  },
];

export default function VizEcosystemShowcase() {
  const [activeTab, setActiveTab] = useState("vizpro");
  const current =
    LIVE_VENTURES.find((v) => v.id === activeTab) || LIVE_VENTURES[0];

  return (
    <section
      id="viz-ecosystem-section"
      className="bg-background py-20 sm:py-24 border-b border-border"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary">
              <Globe className="h-4 w-4" />
              TAYYABA ADNAN (MANAGING DIRECTOR) · LIVE VIZPRO ECOSYSTEM
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
              One Ecosystem. Zero Silos.
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Live commercial &amp; engineering portfolio led by{" "}
              <strong className="text-foreground">
                Tayyaba Adnan (Managing Director &amp; Senior .NET / Healthcare MIS Architect)
              </strong>{" "}
              and{" "}
              <strong className="text-foreground">
                Adnan Sheeraz (Practice Lead · IBM Champion)
              </strong>{" "}
              across Pakistan, Saudi Arabia (KSA), and the UAE.
            </p>
          </div>

          {/* Direct Live Website Pills */}
          <div className="flex flex-wrap gap-2">
            {LIVE_VENTURES.map((v) => (
              <a
                key={v.id}
                href={v.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-primary/35 bg-secondary px-3.5 py-1.5 font-mono text-xs font-bold text-primary hover:bg-primary hover:text-primary-foreground transition"
              >
                <span>{v.domain}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            ))}
          </div>
        </div>

        {/* Interactive 4-Platform Selector Tabs */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {LIVE_VENTURES.map((v) => {
            const isSelected = v.id === activeTab;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => setActiveTab(v.id)}
                className={`text-left rounded-3xl border p-4 transition-all ${
                  isSelected
                    ? "border-primary bg-primary text-primary-foreground shadow-[0_12px_30px_rgba(16,185,129,0.28)]"
                    : "border-border bg-card text-foreground hover:border-primary/50"
                }`}
              >
                <div
                  className={`font-mono text-[10px] font-bold uppercase ${
                    isSelected ? "text-primary-foreground/85" : "text-primary"
                  }`}
                >
                  {v.domain}
                </div>
                <div className="mt-1 font-display text-base sm:text-lg font-extrabold">
                  {v.name}
                </div>
                <div
                  className={`mt-1 text-[11px] line-clamp-1 ${
                    isSelected
                      ? "text-primary-foreground/90"
                      : "text-muted-foreground"
                  }`}
                >
                  {v.role}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Live Platform Deep-Dive Card */}
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="rounded-[2.25rem] border-2 border-primary/35 bg-card p-6 sm:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.06)] space-y-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-border pb-6">
            <div className="space-y-1.5">
              <div className="font-mono text-xs font-extrabold uppercase tracking-wider text-primary">
                {current.badge}
              </div>
              <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-foreground">
                {current.name} —{" "}
                <span className="text-primary">{current.tagline}</span>
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-muted-foreground">
                {current.role}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <a
                href={current.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-extrabold text-primary-foreground shadow-md hover:opacity-90 transition"
              >
                Visit {current.domain}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              {current.appUrl && (
                <a
                  href={current.appUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-secondary px-4 py-2.5 text-xs font-bold text-primary hover:bg-primary hover:text-primary-foreground transition"
                >
                  Launch Live Cloud App
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-12 items-start">
            {/* Left Summary + KPIs */}
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                {current.summary}
              </p>

              <div className="grid grid-cols-2 gap-3">
                {current.kpis.map((kpi) => (
                  <div
                    key={kpi}
                    className="rounded-2xl border border-primary/25 bg-secondary/70 p-3.5 font-mono text-xs font-extrabold text-primary"
                  >
                    {kpi}
                  </div>
                ))}
              </div>
            </div>

            {/* Right Key Capabilities from Live Site */}
            <div className="lg:col-span-7 rounded-3xl border border-border bg-secondary/50 p-6 space-y-4">
              <div className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
                Verified Live Platform Capabilities ({current.domain})
              </div>
              <ul className="space-y-3">
                {current.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-xs sm:text-sm font-semibold text-foreground"
                  >
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Regional Compliance & Governance Bar (From vizprosolutions.com) */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 pt-2 border-t border-border">
            <div className="rounded-2xl bg-secondary/60 p-3.5">
              <div className="font-mono text-[11px] font-extrabold text-primary">
                PAKISTAN HEALTHCARE &amp; DRAP
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">
                PHC / SHCC / MSDS 10 Functional Areas, DRAP License &amp; FBR Digital POS
              </div>
            </div>
            <div className="rounded-2xl bg-secondary/60 p-3.5">
              <div className="font-mono text-[11px] font-extrabold text-primary">
                SAUDI ARABIA (KSA)
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">
                PDPL &amp; NPHIES-Aware Architecture · Send Care Home (Pay in SAR)
              </div>
            </div>
            <div className="rounded-2xl bg-secondary/60 p-3.5">
              <div className="font-mono text-[11px] font-extrabold text-primary">
                UNITED ARAB EMIRATES (UAE)
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">
                Emirate Health ICT Confidentiality Framework · Pay in AED / USD
              </div>
            </div>
            <div className="rounded-2xl bg-secondary/60 p-3.5">
              <div className="font-mono text-[11px] font-extrabold text-primary">
                GLOBAL CLINICAL &amp; EAM
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">
                JCI · ECRI · ISO 55000 · FDA 21 CFR Part 11 Calibration &amp; IBM Maximo MAS
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}