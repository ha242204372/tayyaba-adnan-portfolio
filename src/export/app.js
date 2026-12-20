// Static portfolio behaviour: no framework, no build step, no backend.

const PROJECTS = [
  {
    title: "Biometric Attendance Management System",
    period: "2020",
    organization: "HISDU — Government of Punjab",
    role: "Lead Software Engineer (.NET & Angular)",
    description:
      "Comprehensive biometric attendance platform featuring employee, department, and administrator views; real-time attendance analysis, leave requests, notifications, holiday lists, and automated daily departmental reporting.",
    tools: ["ASP.NET", "C#", "Angular", "MVC", "SQL Server"],
    result:
      "Automated daily attendance tracking and leave compliance across provincial healthcare departments with zero manual spreadsheet reconciliation.",
  },
  {
    title: "Healthcare HRMIS (Human Resource Management Information System)",
    period: "2017–2018",
    organization: "HISDU & Specialized Health Department",
    role: "Senior .NET & Database Developer",
    description:
      "Large-scale healthcare HR portal enhancements covering public health facilities, employee and service records, transfers and postings, leave management, and executive ministry reporting.",
    tools: ["ASP.NET", "C#", "SQL Server", "AngularJS", "MVC", "Bootstrap"],
    result:
      "Centralized thousands of healthcare employee service records, transfers, and postings into a unified auditable provincial portal.",
  },
  {
    title: "Medicine Inventory Management System",
    period: "2017",
    organization: "Primary & Secondary Healthcare Department",
    role: "Full-Stack .NET Engineer",
    description:
      "Hospital medicine-inventory portal built for District Headquarters (DHQ) and Tehsil Headquarters (THQ) facilities, featuring administrative stock records and multi-criteria reporting.",
    tools: ["ASP.NET", "C#", "MVC", "AngularJS", "SQL Server"],
    result:
      "Enabled real-time stock visibility across DHQ and THQ hospitals, preventing critical medicine stock-outs and improving procurement accuracy.",
  },
  {
    title: "ADP Schemes MIS & Tertiary Health Information System",
    period: "From 2016",
    organization: "Government of Punjab",
    role: "Software Engineer",
    description:
      "Executive health-facility scheme dashboards covering project scope, procurement timelines, financial allocations, fund releases, and expenditure tracking with linked health-information portals.",
    tools: ["ASP.NET", "C#", "SQL Server", "jQuery", "Bootstrap"],
    result:
      "Delivered end-to-end financial transparency on Annual Development Programme (ADP) healthcare allocations, releases, and facility expenditure.",
  },
  {
    title: "GMP Audit Information System",
    period: "2017",
    organization: "Primary & Secondary Healthcare Department",
    role: "Software Engineer",
    description:
      "Regulatory inspection portal for pharmaceutical manufacturing-company inspections, inspector records, standardized audit parameters, and compliance reporting.",
    tools: ["ASP.NET", "C#", "MVC", "AngularJS", "Bootstrap", "SQL Server"],
    result: "Standardized Good Manufacturing Practice (GMP) inspection workflows and digitized regulatory audit scoring.",
  },
  {
    title: "Prescription Management Information System",
    period: "2016",
    organization: "Primary & Secondary Healthcare Department",
    role: "Software Engineer",
    description:
      "Outpatient prescription tracking system covering patients, doctors, and prescribed medicines, complete with clinical reports and graphical summaries.",
    tools: ["ASP.NET", "C#", "AngularJS", "SQL Server"],
    result: "Digitized outpatient prescription records and provided graphical prescribing insights for hospital administrators.",
  },
  {
    title: "Attendance, IT Asset Inventory & Hospitality Suite",
    period: "2012–2014",
    organization: "Saudi Binladin Group (Jeddah, KSA)",
    role: ".NET Developer & Application Consultant",
    description:
      "Enterprise site attendance tracking, shift and attendance imports, amendments, and consolidated reports; IT asset inventory by employee, asset code, and location; plus the Sadeem Hotel web platform.",
    tools: ["ASP.NET", "C#", "VB.NET", "Ajax", "JavaScript", "SQL Server"],
    result:
      "Streamlined multi-site workforce attendance imports and tracked enterprise IT assets by employee and location across Jeddah operations.",
  },
  {
    title: "Helpdesk, Network Alarms & Telecom Prefix Management",
    period: "Jun 2008 – Feb 2012",
    organization: "World Call — An Oman Telecom Company",
    role: "Software Engineer",
    description:
      "Mission-critical telecom operations suite: IT ticket and hardware-request tracking with automated notifications; network-device alarm monitoring with GPS integration; and centralized telecom prefix records with bulk changes and reporting.",
    tools: ["ASP.NET", "C#", "ASP", "Oracle", "SQL Server"],
    result:
      "Integrated real-time GPS network alarm monitoring and centralized telecom prefix administration across regional operations.",
  },
  {
    title: "Enterprise Human Resource Management System",
    period: "2007",
    organization: "Cyber System (Pvt) Ltd.",
    role: "Software Engineer",
    description:
      "Core HR and finance system covering employee and departmental records, funds, divisions, invoices, invoice batches, and advanced multi-parameter search.",
    tools: ["ASP.NET", "C#", "SQL Server", "JavaScript"],
    result: "Unified employee records, departmental funds, and batch invoicing into a single searchable SQL Server application.",
  },
  {
    title: "Realexams.net Educational E-Commerce & Sales CRM",
    period: "Jun 2005 – Dec 2006",
    organization: "eTechsol",
    role: "Software Developer",
    description:
      "Educational e-commerce platform with study-material listings, shopping carts, and user access control; integrated sales orders, invoicing, Crystal Reports, and event-driven email automation.",
    tools: ["ASP.NET", "Visual Basic", "SQL Server", "Crystal Reports"],
    result: "Launched full-cycle digital study material commerce with automated order invoicing and event-driven customer emails.",
  },
];

const VOICE_TEXT =
  "Hello! I am Tayyaba Adnan, Managing Director at VizPro Solutions and VizTech Solutions, and a full-stack software engineer with over twenty years of experience building healthcare and enterprise systems across Pakistan, Saudi Arabia and the UAE. Welcome to my portfolio.";

/* ---------- project grid ---------- */
const grid = document.getElementById("projectGrid");
if (grid) {
  grid.innerHTML = PROJECTS.map(
    (project) => `
      <article class="card" data-reveal>
        <span class="num">${project.period} · ${project.organization}</span>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <ul class="chips">${project.tools.map((tool) => `<li>${tool}</li>`).join("")}</ul>
        <p class="tagline">Impact: ${project.result}</p>
      </article>`
  ).join("");
}

/* ---------- scroll reveal ---------- */
const revealItems = document.querySelectorAll("[data-reveal]");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

/* ---------- mobile nav ---------- */
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks.addEventListener("click", (event) => {
    if (event.target.tagName === "A") navLinks.classList.remove("open");
  });
}

/* ---------- hero media toggle ---------- */
const video = document.getElementById("heroVideo");
const still = document.getElementById("heroStill");
const mediaToggle = document.getElementById("mediaToggle");
let showingVideo = true;

if (mediaToggle && video && still) {
  mediaToggle.addEventListener("click", () => {
    showingVideo = !showingVideo;
    video.classList.toggle("hidden", !showingVideo);
    still.classList.toggle("hidden", showingVideo);
    mediaToggle.textContent = showingVideo ? "Show still" : "Play animation";
    if (showingVideo) video.play().catch(() => {});
  });
}

/* ---------- background music ---------- */
const music = document.getElementById("musicAudio");
const musicToggle = document.getElementById("musicToggle");

if (music && musicToggle) {
  music.volume = 0.3;
  const sync = () => {
    musicToggle.textContent = music.paused ? "Muted" : "Music";
  };
  music.play().catch(() => {});
  const unlock = () => {
    if (music.paused) music.play().catch(() => {});
    sync();
  };
  window.addEventListener("pointerdown", unlock, { once: true });
  music.addEventListener("play", sync);
  music.addEventListener("pause", sync);
  musicToggle.addEventListener("click", () => {
    if (music.paused) music.play().catch(() => {});
    else music.pause();
    sync();
  });
}

/* ---------- voice introduction ---------- */
const voice = document.getElementById("voiceAudio");
const voiceBtn = document.getElementById("voiceBtn");
const voiceStop = document.getElementById("voiceStop");
const captionText = document.getElementById("captionText");
const captionLabel = document.querySelector(".captions-label");
const words = VOICE_TEXT.split(/\s+/);

function restartScene() {
  if (!video || !showingVideo) return;
  video.currentTime = 0;
  video.play().catch(() => {});
}

if (voice && voiceBtn && captionText) {
  voiceBtn.addEventListener("click", () => {
    restartScene();
    voice.currentTime = 0;
    voice.play().catch(() => {
      captionText.textContent = VOICE_TEXT;
    });
    voiceBtn.classList.add("hidden");
    if (voiceStop) voiceStop.classList.remove("hidden");
    if (captionLabel) captionLabel.textContent = "Live captions";
  });

  voice.addEventListener("timeupdate", () => {
    if (!voice.duration) return;
    const spoken = Math.max(1, Math.round((voice.currentTime / voice.duration) * words.length));
    captionText.textContent = words.slice(Math.max(0, spoken - 18), spoken).join(" ");
  });

  voice.addEventListener("ended", () => {
    voiceBtn.classList.remove("hidden");
    if (voiceStop) voiceStop.classList.add("hidden");
    if (captionLabel) captionLabel.textContent = "Voice introduction";
    captionText.textContent = "Tap “Hear Introduction” for a short welcome in my own voice.";
  });

  if (voiceStop) {
    voiceStop.addEventListener("click", () => {
      voice.pause();
      voice.currentTime = 0;
      voiceBtn.classList.remove("hidden");
      voiceStop.classList.add("hidden");
      if (captionLabel) captionLabel.textContent = "Voice introduction";
      captionText.textContent = "Tap “Hear Introduction” for a short welcome in my own voice.";
    });
  }
}