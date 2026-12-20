import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Briefcase,
  Building2,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Rocket,
  ShieldCheck,
  Sparkles,
  Store,
  TrendingUp,
} from "lucide-react";

const BUSINESS_PILLARS = [
  {
    id: "products",
    tag: "PILLAR 01 // DIGITAL PRODUCTS",
    title: "Turnkey Software & Digital Products",
    subtitle: "Ready-to-Deploy Enterprise & Healthcare Suites",
    icon: Cpu,
    description:
      "Pre-engineered, battle-tested software products built on C#, ASP.NET MVC, Angular, and SQL Server—ready for rapid customization and deployment.",
    offerings: [
      "Biometric Attendance & Leave Management Suite",
      "Hospital & Pharmacy Medicine Inventory MIS",
      "Complete HRMIS (Employee Records, Transfers, Payroll & Postings)",
      "GMP Audit, Compliance & Prescription Management Portals",
    ],
    badge: "Fast Deployment · Licensing & Customization",
  },
  {
    id: "development",
    tag: "PILLAR 02 // TECH DEVELOPMENT",
    title: "Custom .NET & Web Application Engineering",
    subtitle: "Full-Lifecycle Software Development Services",
    icon: Code2,
    description:
      "End-to-end architecture, database modeling, frontend engineering, and legacy system modernization for mission-critical operations.",
    offerings: [
      "Custom C#, ASP.NET MVC & Modern Angular Web Applications",
      "High-Volume SQL Server & Oracle Database Design (Procs, Views, Triggers)",
      "Legacy VB.NET / Web Forms / Classic ASP to Modern MVC Migration",
      "Executive BI Dashboards, Crystal Reports & Automated Workflows",
    ],
    badge: "Dedicated Engineering · Full SDLC Delivery",
  },
  {
    id: "consulting",
    tag: "PILLAR 03 // BUSINESS CONSULTING",
    title: "Technology & Digital Transformation Consulting",
    subtitle: "Strategic Advisory from a 20+ Year Principal Architect",
    icon: Briefcase,
    description:
      "Bridging business operations and software execution through structured requirements analysis, use-case modeling, and enterprise system audits.",
    offerings: [
      "Requirements Gathering, Use-Case Diagrams & Technical Roadmaps",
      "Healthcare MIS & Public-Sector Digital Transformation Advisory",
      "Database Performance Audits & Reporting Automation Strategy",
      "Fractional CTO / Principal .NET Architect Retainers",
    ],
    badge: "Executive Advisory · Process Optimization",
  },
];

const CLIENT_SEGMENTS = [
  {
    title: "Startups & New Ventures",
    urduTitle: "Startups (Naye Ventures)",
    icon: Rocket,
    fit: "MVP Architecture, Scalable .NET & Angular Product Engineering, Database Foundation & Technical Co-Founder Advisory.",
    outcome: "Launch investor-ready software products on a rock-solid enterprise database architecture.",
  },
  {
    title: "Small & Medium Businesses (SMBs)",
    urduTitle: "Chhotay aur Darmiyanay Businesses",
    icon: Store,
    fit: "Turnkey Attendance, HR, Inventory, Invoicing, E-Commerce & Custom Business Automation Portals.",
    outcome: "Eliminate manual spreadsheets and automate daily operations, sales, and staff reporting.",
  },
  {
    title: "Large Enterprises & Gov Departments",
    urduTitle: "Bari Companies & Government Ministries",
    icon: Building2,
    fit: "Provincial Healthcare MIS (HISDU-scale), Multi-Site Attendance, Telecom Alarm/Prefix Systems & High-Security SQL/Oracle Portals.",
    outcome: "Proven 20+ year track record with Government of Punjab, Saudi Binladin Group (KSA), and World Call Telecom.",
  },
];

export default function BusinessVentureSection({ services = [] }) {
  return (
    <section
      id="business-section"
      className="relative z-10 border-y border-border bg-card/70 py-16 backdrop-blur-md"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              02 // FOUNDER VENTURE & BUSINESS SOLUTIONS
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Software Products, Tech Development & Business Consulting
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Founded by <strong className="text-foreground">Tayyaba Adnan</strong>, our technology & consulting practice combines the agility of a newly launched digital venture with <strong className="text-primary">20+ years of proven enterprise engineering</strong> across Pakistan and Saudi Arabia.
            </p>
          </div>

          <div className="rounded-2xl border border-primary/30 bg-secondary/80 px-5 py-4 text-xs space-y-1 shrink-0">
            <div className="font-mono uppercase text-primary font-bold">
              ACTIVE MARKETS & SECTORS
            </div>
            <div className="font-semibold text-foreground text-sm">
              Startups · SMBs · Large Enterprises · Gov Ministries
            </div>
            <div className="text-muted-foreground">
              Healthcare · Telecom · HR & Attendance · Inventory · E-Commerce
            </div>
          </div>
        </div>

        {/* 3 Core Business Offerings (Software Products, Tech Dev, Business Consulting) */}
        <div className="grid gap-6 lg:grid-cols-3">
          {BUSINESS_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.id}
                whileHover={{ y: -8, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 280, damping: 20 }}
              >
                <Card className="h-full flex flex-col justify-between border-primary/30 bg-background/85 shadow-[0_0_30px_rgba(11,217,139,0.07)] hover:border-primary transition">
                  <CardHeader className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-bold text-accent">
                        {pillar.tag}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary border border-primary/30">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <CardTitle className="font-display text-xl text-foreground">
                      {pillar.title}
                    </CardTitle>
                    <CardDescription className="text-xs font-semibold text-primary">
                      {pillar.subtitle}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {pillar.description}
                    </p>

                    <div className="space-y-2 pt-1">
                      {pillar.offerings.map((item) => (
                        <div
                          key={item}
                          className="flex items-start gap-2 rounded-lg bg-secondary/60 px-3 py-2 text-xs text-foreground"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2">
                      <Badge
                        variant="outline"
                        className="w-full justify-center py-1.5 font-mono text-[11px] border-primary/40 text-primary"
                      >
                        {pillar.badge}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Who We Serve: Startups, Chhotay Businesses (SMBs), Bari Companies (Enterprises) */}
        <div className="space-y-5">
          <div className="flex items-center gap-2.5">
            <div className="h-5 w-1.5 rounded-full bg-accent" />
            <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground">
              Tailored Solutions for Every Business Stage (Startups, Chhotay Businesses & Bari Companies)
            </h3>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {CLIENT_SEGMENTS.map((seg) => {
              const SegIcon = seg.icon;
              return (
                <motion.div
                  key={seg.title}
                  whileHover={{ y: -5 }}
                  className="rounded-2xl border border-border bg-background/80 p-5 space-y-3 hover:border-accent/60 transition"
                >
                  <div className="flex items-center justify-between">
                    <Badge className="bg-accent/15 text-accent border border-accent/30 text-xs">
                      {seg.urduTitle}
                    </Badge>
                    <SegIcon className="h-5 w-5 text-accent" />
                  </div>
                  <h4 className="font-display text-lg font-bold text-foreground">
                    {seg.title}
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    <strong className="text-foreground">What We Deliver: </strong>
                    {seg.fit}
                  </p>
                  <div className="rounded-xl bg-primary/10 border border-primary/20 p-3 text-xs text-primary font-medium">
                    ✓ {seg.outcome}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}