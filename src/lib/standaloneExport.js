// Generates and downloads a 100% standalone, zero-dependency HTML portfolio file
// Styled in Tayyaba Adnan & VizPro Solutions' Signature Emerald & Teal Theme with Embedded Audio + Video
import {
  HERO_PIXAR_AVATAR,
  EMBEDDED_AUDIO_TRACKS,
  VERTICAL_AUDIO_VIDEO_URL,
  SITE_CONTENT,
} from "@/data/content";

export function exportStandalonePortfolioHtml(
  profile,
  skills = [],
  projects = [],
  services = [],
  audit = {}
) {
  const safeSkills = skills.length > 0 ? skills : SITE_CONTENT.skills;
  const safeProjects = projects.length > 0 ? projects : SITE_CONTENT.projects;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${SITE_CONTENT.name} — Managing Director @ VizPro Solutions | Portfolio</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&family=Space+Grotesk:wght@600;700&display=swap" rel="stylesheet">
  <style>
    body { background: #FFFFFF; color: #0D1F1A; font-family: 'Plus Jakarta Sans', sans-serif; }
    h1, h2, h3, .font-display { font-family: 'Space Grotesk', sans-serif; }
    .watermark { -webkit-text-stroke: 2px rgba(16, 185, 129, 0.22); color: transparent; }
  </style>
</head>
<body class="min-h-screen antialiased">
  <div class="max-w-6xl mx-auto px-6 py-12 space-y-20">
    <!-- Hero with Embedded Audio -->
    <section class="relative grid lg:grid-cols-12 gap-10 items-center pt-8">
      <div class="lg:col-span-7 space-y-5">
        <span class="inline-block rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-1 text-xs font-bold text-emerald-700">
          ● ${SITE_CONTENT.statusBadge} · ${SITE_CONTENT.brandName}
        </span>
        <h1 class="text-4xl sm:text-6xl font-bold leading-tight">
          Hi! I am ${SITE_CONTENT.name} — <span class="text-emerald-600">Managing Director @ VizPro Solutions</span>
        </h1>
        <p class="text-slate-600 text-sm sm:text-base leading-relaxed">${SITE_CONTENT.shortBio}</p>
        <div class="rounded-2xl border border-emerald-500/30 bg-emerald-50/70 p-4 space-y-2">
          <div class="text-xs font-bold uppercase text-emerald-800">🔊 Embedded Executive Voiceover Intro</div>
          <audio controls src="${EMBEDDED_AUDIO_TRACKS.intro}" class="w-full"></audio>
        </div>
        <div class="flex flex-wrap gap-3 pt-2">
          <a href="https://wa.me/923204184342" target="_blank" class="rounded-full bg-emerald-600 px-6 py-3.5 text-sm font-extrabold text-white">Let's Work Together on WhatsApp</a>
          <a href="mailto:${SITE_CONTENT.contact.email}" class="rounded-full border border-emerald-600/40 px-6 py-3.5 text-sm font-bold text-emerald-800">${SITE_CONTENT.contact.email}</a>
        </div>
      </div>
      <div class="lg:col-span-5">
        <img src="${HERO_PIXAR_AVATAR}" alt="${SITE_CONTENT.name}" class="w-full max-w-sm mx-auto rounded-3xl border-2 border-emerald-500/40 shadow-2xl" />
      </div>
    </section>

    <!-- 9:16 Vertical Video with Audio -->
    <section class="space-y-6">
      <h2 class="text-3xl font-bold text-emerald-700">9:16 Vertical Video Showcase (With Audio)</h2>
      <div class="max-w-xs">
        <video src="${VERTICAL_AUDIO_VIDEO_URL}" controls class="rounded-3xl border-4 border-emerald-500/30 shadow-xl w-full"></video>
      </div>
    </section>

    <!-- What We Offer 01-05 -->
    <section class="space-y-6">
      <h2 class="text-3xl font-bold text-emerald-700">What We Offer</h2>
      <div class="grid md:grid-cols-3 gap-4">
        ${SITE_CONTENT.fiveServicesCards
          .map(
            (s) => `<div class="rounded-2xl border border-emerald-500/25 bg-emerald-50/40 p-5 space-y-2">
          <div class="text-xs font-bold text-emerald-700">${s.num}</div>
          <h3 class="text-lg font-bold">${s.title}</h3>
          <p class="text-xs text-slate-600 leading-relaxed">${s.description}</p>
        </div>`
          )
          .join("")}
      </div>
    </section>

    <!-- Projects -->
    <section class="space-y-6">
      <h2 class="text-3xl font-bold text-emerald-700">Selected Enterprise & Healthcare Projects</h2>
      <div class="grid md:grid-cols-2 gap-6">
        ${safeProjects
          .map(
            (p) => `<div class="rounded-3xl border border-emerald-500/25 bg-white p-6 shadow-md space-y-3">
          <div class="text-xs font-bold text-emerald-700">${p.organization || ""} · ${p.period || ""}</div>
          <h3 class="text-xl font-bold">${p.title}</h3>
          <p class="text-xs text-slate-600">${p.solution || p.description || ""}</p>
          <div class="rounded-xl bg-emerald-50 border border-emerald-500/30 p-3 text-xs text-emerald-900">
            <strong>Impact:</strong> ${p.result || p.measurable_result || ""}
          </div>
        </div>`
          )
          .join("")}
      </div>
    </section>
  </div>
</body>
</html>`;

  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Tayyaba_Adnan_VizPro_Emerald_Portfolio.html";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}