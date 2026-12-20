import { SITE_CONTENT } from "./content";
import { INITIAL_PROJECTS } from "./initialPortfolioData";

export const PROFILE = {
  name: "Tayyaba Adnan",
  role: "Managing Director, VizPro Solutions & VizTech Solutions",
  headline: "Full-Stack Engineering Leadership for Healthcare & Enterprise Systems.",
  intro:
    "Managing Director of VizPro Solutions and VizTech Solutions, and a hands-on full-stack engineer with 20+ years delivering hospital information systems, pharmacy ERP platforms and enterprise applications across Pakistan, Saudi Arabia and the UAE.",
  badges: [
    "Managing Director @ VizPro Solutions",
    "Senior .NET & Healthcare MIS Architect",
  ],
  voiceIntro:
    "Hello! I am Tayyaba Adnan, Managing Director at VizPro Solutions and VizTech Solutions, and a full-stack software engineer with over twenty years of experience building healthcare and enterprise systems across Pakistan, Saudi Arabia and the UAE. Welcome to my portfolio.",
  voiceAudio: "/intro-tayyaba.mp3",
  media: {
    image: "/hero-tayyaba-full.png",
    imageFallback:
      "https://media.base44.com/images/public/6b27f55e85fceb6705f6b83f/0b6cbe30d1fccbcb4ecdc15b5fe6b912_generated_image.png",
    video: "/hero-tayyaba-full.mp4",
    music: "/hero-music.mp3",
  },
  stats: [
    { value: "20+", label: "Years in software engineering" },
    { value: "4 Platforms", label: "VizMedCare · VizPharma · VizSehat · VizCatalyst" },
    { value: "PK · KSA · UAE", label: "Healthcare & enterprise delivery" },
  ],
  stack: [
    {
      group: "Backend & APIs",
      items: ["C#", "ASP.NET MVC", ".NET Core", "Web Forms", "VB.NET", "REST APIs"],
    },
    {
      group: "Frontend",
      items: ["Angular", "JavaScript", "HTML5 / CSS3", "Bootstrap", "jQuery"],
    },
    {
      group: "Data & Reporting",
      items: ["SQL Server", "Oracle", "MySQL", "Crystal Reports", "Power BI", "Cognos"],
    },
    {
      group: "Healthcare & Enterprise",
      items: ["HIS / HMIS", "FHIR / HL7", "EMR", "IBM Maximo", "Inventory & Billing"],
    },
  ],
  contact: {
    phone: "+92 320 4184342",
    whatsappUrl: "https://wa.me/923204184342",
    email: "tayyaba.qadir@gmail.com",
    website: "https://vizprosolutions.com/#top",
    location: "Lahore, Pakistan · Serving Pakistan, KSA & UAE",
  },
  ventures: [
    {
      id: "vizpro",
      name: "VizPro Solutions",
      domain: "vizprosolutions.com",
      url: "https://vizprosolutions.com/#top",
      role: "Commercial front door for the whole VizPro ecosystem",
      tagline: "Connected Healthcare. Intelligent Assets. One Accountable Team.",
      summary:
        "Unites specialised hospital, pharmacy and clinic software with an IBM Maximo Application Suite centre of excellence across Pakistan, Saudi Arabia and the UAE.",
      kpis: [
        "99.98% clinical workflow uptime",
        "50–500 bed hospital compass",
        "PHC / SHCC / JCI / ECRI ready",
        "KSA (PDPL & NPHIES) · UAE health ICT",
      ],
      highlights: [
        "One commercial front door with one engineering backbone (viztechsol.com)",
        "VizMedCare native bio-med desk plus enterprise IBM Maximo MAS",
        "PM vs AEM risk-based maintenance and FDA 21 CFR Part 11 calibration trails",
      ],
    },
    {
      id: "vizmedcare",
      name: "VizMedCare 360°",
      domain: "vizmedcare.com",
      url: "https://vizmedcare.com/",
      appUrl: "https://app.vizmedcare.com/",
      role: "Hospital operating system for Pakistan & Gulf hospitals",
      tagline: "Five Places. One Patient Record. Accountable Care.",
      summary:
        "One-window hospital operations connecting front desk, clinical and IPD, diagnostics, pharmacy, finance, administration, the Gemini AI hub and the patient portal with PHC/MSDS readiness.",
      kpis: [
        "8 connected hospital workspaces",
        "CareFlow journey ribbon & safety rail",
        "Gemini AI hub (SOAP copilot & ICD-10)",
        "PHC / MSDS 10 functional areas",
      ],
      highlights: [
        "CareFlow engine: journey ribbon, responsibility queue, safety rail and evidence drawer",
        "Gemini AI hub: symptom triage, SOAP copilot with ICD-10 and prescription safety review",
        "HSE & green hospital: caregiver PPE, biomedical waste segregation and medical-gas checks",
      ],
    },
    {
      id: "viztechsol",
      name: "VizTech Solutions",
      domain: "viztechsol.com",
      url: "https://viztechsol.com/",
      role: "Engineering & cloud backbone — build, connect, scale",
      tagline: "Your Software. Your Next Advantage.",
      summary:
        "Delivers custom enterprise software (.NET, C#, SQL Server, Oracle, FHIR/HL7 APIs), SaaS/PaaS/IaaS cloud foundations, IBM Maximo 7.6 to MAS migrations and business intelligence.",
      kpis: [
        "Build · SaaS · PaaS · IaaS",
        "IBM Maximo 7.6 & MAS migration",
        "Cognos · Power BI · Tableau · Crystal",
        "12 regulated industries served",
      ],
      highlights: [
        "Custom software and legacy modernisation, including FHIR/HL7 interoperability",
        "IBM Maximo & MAS upgrades, managed support (AMS), configuration and integrations",
        "Data warehousing, ETL and executive BI across Cognos, Power BI, Tableau and Crystal Reports",
      ],
    },
    {
      id: "vizpharma",
      name: "VizPharma 360°",
      domain: "vizpharma.com",
      url: "https://vizpharma.com/",
      appUrl: "https://app.vizpharma.com/",
      role: "DRAP-licensed digital pharmacy & cold-chain cloud ERP",
      tagline: "Authentic medicines in 45 minutes, guaranteed 2–8°C.",
      summary:
        "DRAP-licensed pharmacy and cloud ERP with real-time FEFO batch and expiry tracking, FBR POS QR invoicing, AI prescription checks, chronic auto-refill and 'Send Care Home' for overseas families.",
      kpis: [
        "2–8°C validated cold chain",
        "Zero expired dispatches (FEFO)",
        "Send Care Home in SAR / AED / USD",
        "DRAP & FBR POS QR verified",
      ],
      highlights: [
        "Overseas families in KSA, UAE, UK and USA order medicines for family in Pakistan",
        "Barcode POS, FEFO batch control and 5-minute cold-chain telemetry",
        "B2B institutional wholesale with 15–45 day trade credit and batch COA",
      ],
    },
  ],
  compliance: [
    {
      title: "Pakistan healthcare & DRAP",
      detail: "PHC / SHCC / MSDS 10 functional areas, DRAP licence & FBR digital POS",
    },
    {
      title: "Saudi Arabia (KSA)",
      detail: "PDPL & NPHIES-aware architecture · Send Care Home in SAR",
    },
    {
      title: "United Arab Emirates",
      detail: "Emirate health ICT confidentiality framework · payments in AED / USD",
    },
    {
      title: "Global clinical & EAM",
      detail: "JCI · ECRI · ISO 55000 · FDA 21 CFR Part 11 · IBM Maximo MAS",
    },
  ],
  offerings: SITE_CONTENT.fiveServicesCards,
  framework: [
    {
      step: "01",
      title: "Understand the Operation & Audit",
      description:
        "Review hospital departments, clinic workflows, pharmacy cold chain or enterprise asset bottlenecks with clear upfront scope.",
    },
    {
      step: "02",
      title: "Architecture Blueprint & Compliance Mapping",
      description:
        "Role-based workspace design, SQL Server / Oracle schema modelling, and PHC/MSDS, DRAP, KSA PDPL/NPHIES or JCI evidence mapping.",
    },
    {
      step: "03",
      title: "Resilient Engineering & HIS / Maximo Integration",
      description:
        "Full-stack delivery through VizTech Solutions — deploying VizMedCare 360°, VizPharma 360°, VizSehat, custom .NET/FHIR APIs or IBM Maximo MAS.",
    },
    {
      step: "04",
      title: "Live Clinical & Executive QA Handover",
      description:
        "Direct acceptance verification led by Managing Director Tayyaba Adnan, with managed support (AMS) and team training.",
    },
  ],
  radar: SITE_CONTENT.technicalRadar,
  projects: INITIAL_PROJECTS,
};