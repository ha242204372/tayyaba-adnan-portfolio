# Tayyaba Adnan Portfolio — Source Code

Standalone, dependency-free version of the portfolio: plain HTML, CSS and JavaScript.
Media files referenced by the code live in a `media/` folder next to `index.html`
(hero-tayyaba-full.mp4, hero-tayyaba-full.png, hero-music.mp3, intro-tayyaba.mp3).

---

## 1. index.html

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Tayyaba Adnan | Managing Director, VizPro Solutions &amp; Full-Stack Engineer</title>
    <meta
      name="description"
      content="Portfolio of Tayyaba Adnan — Managing Director of VizPro Solutions and VizTech Solutions, Senior .NET & Healthcare MIS Architect with 20+ years across Pakistan, Saudi Arabia and the UAE."
    />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@600;700&family=JetBrains+Mono:wght@500;600&display=swap"
      rel="stylesheet"
    />
    <link rel="stylesheet" href="./styles.css" />
  </head>
  <body>
    <header class="nav">
      <div class="nav-inner">
        <a class="brand" href="#profile">Tayyaba Adnan</a>
        <button class="nav-toggle" id="navToggle" aria-label="Open menu" aria-expanded="false">Menu</button>
        <nav class="nav-links" id="navLinks">
          <a href="#ecosystem">Ecosystem</a>
          <a href="#offerings">What we offer</a>
          <a href="#projects">Projects</a>
          <a href="#framework">Framework</a>
          <a href="#stack">Stack</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>

    <main>
      <section id="profile" class="hero">
        <div class="hero-grid">
          <div class="hero-media" data-reveal>
            <div class="media-frame">
              <video
                id="heroVideo"
                class="media"
                poster="./media/hero-tayyaba-full.png"
                autoplay
                muted
                loop
                playsinline
                preload="auto"
              >
                <source src="./media/hero-tayyaba-full.mp4" type="video/mp4" />
              </video>
              <img
                id="heroStill"
                class="media hidden"
                src="./media/hero-tayyaba-full.png"
                alt="Tayyaba Adnan in a dark executive office"
              />
              <span class="badge-tag">Animated introduction</span>
              <button class="chip-btn chip-left" id="mediaToggle" type="button">Show still</button>
              <button class="chip-btn chip-right" id="musicToggle" type="button">Music</button>
            </div>
          </div>

          <div class="hero-copy" data-reveal>
            <span class="eyebrow">Managing Director &amp; Full-Stack Engineer</span>
            <h1>Tayyaba Adnan</h1>
            <p class="role">Managing Director, VizPro Solutions &amp; VizTech Solutions</p>

            <div class="pill-row">
              <span class="pill">Managing Director @ VizPro Solutions</span>
              <span class="pill">Senior .NET &amp; Healthcare MIS Architect</span>
            </div>

            <h2 class="headline">Full-Stack Engineering Leadership for Healthcare &amp; Enterprise Systems.</h2>
            <p class="intro">
              Managing Director of VizPro Solutions and VizTech Solutions, and a hands-on full-stack engineer with 20+
              years delivering hospital information systems, pharmacy ERP platforms and enterprise applications across
              Pakistan, Saudi Arabia and the UAE.
            </p>

            <dl class="stats">
              <div>
                <dt>20+</dt>
                <dd>Years in software engineering</dd>
              </div>
              <div>
                <dt>4 Platforms</dt>
                <dd>VizMedCare · VizPharma · VizSehat · VizCatalyst</dd>
              </div>
              <div>
                <dt>PK · KSA · UAE</dt>
                <dd>Healthcare &amp; enterprise delivery</dd>
              </div>
            </dl>

            <div class="cta-row">
              <a class="btn btn-gold" href="https://wa.me/923204184342" target="_blank" rel="noreferrer">Book an executive call</a>
              <a class="btn btn-ghost" href="mailto:tayyaba.qadir@gmail.com">Email</a>
            </div>

            <div class="voice">
              <div class="voice-actions">
                <button class="btn btn-gold" id="voiceBtn" type="button">Hear Introduction</button>
                <button class="btn btn-ghost hidden" id="voiceStop" type="button">Mute</button>
              </div>
              <div class="captions">
                <span class="captions-label">Voice introduction</span>
                <p id="captionText">Tap “Hear Introduction” for a short welcome in my own voice.</p>
              </div>
            </div>

            <p class="location">Lahore, Pakistan · Serving Pakistan, KSA &amp; UAE</p>
          </div>
        </div>
      </section>

      <section id="ecosystem" class="section">
        <span class="eyebrow">Business ecosystem</span>
        <h2>Four ventures, one engineering backbone.</h2>
        <div class="grid grid-2">
          <article class="card" data-reveal>
            <h3>VizPro Solutions</h3>
            <p class="muted">Commercial front door for the whole VizPro ecosystem</p>
            <p class="tagline">Connected Healthcare. Intelligent Assets. One Accountable Team.</p>
            <p>
              Unites specialised hospital, pharmacy and clinic software with an IBM Maximo Application Suite centre of
              excellence across Pakistan, Saudi Arabia and the UAE.
            </p>
            <ul class="kpis">
              <li>99.98% clinical workflow uptime</li>
              <li>50–500 bed hospital compass</li>
              <li>PHC / SHCC / JCI / ECRI ready</li>
              <li>KSA (PDPL &amp; NPHIES) · UAE health ICT</li>
            </ul>
            <a class="link" href="https://vizprosolutions.com/#top" target="_blank" rel="noreferrer">vizprosolutions.com</a>
          </article>

          <article class="card" data-reveal>
            <h3>VizMedCare 360°</h3>
            <p class="muted">Hospital operating system for Pakistan &amp; Gulf hospitals</p>
            <p class="tagline">Five Places. One Patient Record. Accountable Care.</p>
            <p>
              One-window hospital operations connecting front desk, clinical and IPD, diagnostics, pharmacy, finance,
              administration, the Gemini AI hub and the patient portal with PHC/MSDS readiness.
            </p>
            <ul class="kpis">
              <li>8 connected hospital workspaces</li>
              <li>CareFlow journey ribbon &amp; safety rail</li>
              <li>Gemini AI hub (SOAP copilot &amp; ICD-10)</li>
              <li>PHC / MSDS 10 functional areas</li>
            </ul>
            <a class="link" href="https://vizmedcare.com/" target="_blank" rel="noreferrer">vizmedcare.com</a>
          </article>

          <article class="card" data-reveal>
            <h3>VizTech Solutions</h3>
            <p class="muted">Engineering &amp; cloud backbone — build, connect, scale</p>
            <p class="tagline">Your Software. Your Next Advantage.</p>
            <p>
              Delivers custom enterprise software (.NET, C#, SQL Server, Oracle, FHIR/HL7 APIs), SaaS/PaaS/IaaS cloud
              foundations, IBM Maximo 7.6 to MAS migrations and business intelligence.
            </p>
            <ul class="kpis">
              <li>Build · SaaS · PaaS · IaaS</li>
              <li>IBM Maximo 7.6 &amp; MAS migration</li>
              <li>Cognos · Power BI · Tableau · Crystal</li>
              <li>12 regulated industries served</li>
            </ul>
            <a class="link" href="https://viztechsol.com/" target="_blank" rel="noreferrer">viztechsol.com</a>
          </article>

          <article class="card" data-reveal>
            <h3>VizPharma 360°</h3>
            <p class="muted">DRAP-licensed digital pharmacy &amp; cold-chain cloud ERP</p>
            <p class="tagline">Authentic medicines in 45 minutes, guaranteed 2–8°C.</p>
            <p>
              DRAP-licensed pharmacy and cloud ERP with real-time FEFO batch and expiry tracking, FBR POS QR invoicing,
              AI prescription checks, chronic auto-refill and “Send Care Home” for overseas families.
            </p>
            <ul class="kpis">
              <li>2–8°C validated cold chain</li>
              <li>Zero expired dispatches (FEFO)</li>
              <li>Send Care Home in SAR / AED / USD</li>
              <li>DRAP &amp; FBR POS QR verified</li>
            </ul>
            <a class="link" href="https://vizpharma.com/" target="_blank" rel="noreferrer">vizpharma.com</a>
          </article>
        </div>
      </section>

      <section id="offerings" class="section">
        <span class="eyebrow">What we offer</span>
        <h2>Platforms and engineering services.</h2>
        <div class="grid grid-2">
          <article class="card" data-reveal>
            <span class="num">01</span>
            <h3>VizMedCare 360° CareFlow &amp; Hospital HIS</h3>
            <p>
              1-Window OPD, IPD, ER, Diagnostics, Pharmacy, Finance, Native Bio-Med Desk, Gemini AI Hub (SOAP Copilot
              &amp; ICD-10), and PHC/MSDS &amp; HSE readiness (vizmedcare.com).
            </p>
          </article>
          <article class="card" data-reveal>
            <span class="num">02</span>
            <h3>VizPharma 360° Cold-Chain ERP &amp; Digital Pharmacy</h3>
            <p>
              DRAP-licensed 2°C–8°C cold-chain OS, FEFO batch/expiry control, FBR POS QR invoicing, Chronic Auto-Refill,
              B2B wholesale, and “Send Care Home” in SAR/AED/USD (vizpharma.com).
            </p>
          </article>
          <article class="card" data-reveal>
            <span class="num">03</span>
            <h3>Custom .NET, FHIR/HL7 &amp; SaaS / PaaS / IaaS Cloud</h3>
            <p>
              Full-lifecycle C#, ASP.NET MVC, Angular, SQL Server &amp; Oracle development, FHIR/HL7 clinical
              interoperability, and SaaS/PaaS/IaaS cloud foundations (viztechsol.com).
            </p>
          </article>
          <article class="card" data-reveal>
            <span class="num">04</span>
            <h3>IBM Maximo / MAS Center of Excellence</h3>
            <p>
              Maximo 7.6 support, MAS migration, OpenShift/AppPoints sizing, CT/MRI/Ventilator Bio-Med registry, PM vs
              AEM scheduling, and FDA 21 CFR Part 11 calibration (vizprosolutions.com).
            </p>
          </article>
          <article class="card" data-reveal>
            <span class="num">05</span>
            <h3>VizSehat Clinic SaaS &amp; VizCatalyst Enterprise BI</h3>
            <p>
              VizSehat clinic consultation desk, revenue leakage radar &amp; patient health passport—plus IBM Cognos,
              Microsoft Power BI, Tableau &amp; Crystal Reports analytics.
            </p>
          </article>
        </div>
      </section>

      <section id="projects" class="section">
        <span class="eyebrow">Selected delivery record</span>
        <h2>Enterprise &amp; healthcare systems.</h2>
        <div class="grid grid-2" id="projectGrid"></div>
      </section>

      <section id="framework" class="section">
        <span class="eyebrow">Delivery framework</span>
        <h2>Four stages, one accountable lead.</h2>
        <div class="grid grid-2">
          <article class="card" data-reveal>
            <span class="num">01</span>
            <h3>Understand the Operation &amp; Audit</h3>
            <p>
              Review hospital departments, clinic workflows, pharmacy cold chain or enterprise asset bottlenecks with
              clear upfront scope.
            </p>
          </article>
          <article class="card" data-reveal>
            <span class="num">02</span>
            <h3>Architecture Blueprint &amp; Compliance Mapping</h3>
            <p>
              Role-based workspace design, SQL Server / Oracle schema modelling, and PHC/MSDS, DRAP, KSA PDPL/NPHIES or
              JCI evidence mapping.
            </p>
          </article>
          <article class="card" data-reveal>
            <span class="num">03</span>
            <h3>Resilient Engineering &amp; HIS / Maximo Integration</h3>
            <p>
              Full-stack delivery through VizTech Solutions — deploying VizMedCare 360°, VizPharma 360°, VizSehat,
              custom .NET/FHIR APIs or IBM Maximo MAS.
            </p>
          </article>
          <article class="card" data-reveal>
            <span class="num">04</span>
            <h3>Live Clinical &amp; Executive QA Handover</h3>
            <p>
              Direct acceptance verification led by Managing Director Tayyaba Adnan, with managed support (AMS) and team
              training.
            </p>
          </article>
        </div>
      </section>

      <section id="stack" class="section">
        <span class="eyebrow">Technical stack</span>
        <h2>Twenty years of production tooling.</h2>
        <div class="grid grid-4">
          <article class="card" data-reveal>
            <h3>Backend &amp; APIs</h3>
            <ul class="chips">
              <li>C#</li>
              <li>ASP.NET MVC</li>
              <li>.NET Core</li>
              <li>Web Forms</li>
              <li>VB.NET</li>
              <li>REST APIs</li>
            </ul>
          </article>
          <article class="card" data-reveal>
            <h3>Frontend</h3>
            <ul class="chips">
              <li>Angular</li>
              <li>JavaScript</li>
              <li>HTML5 / CSS3</li>
              <li>Bootstrap</li>
              <li>jQuery</li>
            </ul>
          </article>
          <article class="card" data-reveal>
            <h3>Data &amp; Reporting</h3>
            <ul class="chips">
              <li>SQL Server</li>
              <li>Oracle</li>
              <li>MySQL</li>
              <li>Crystal Reports</li>
              <li>Power BI</li>
              <li>Cognos</li>
            </ul>
          </article>
          <article class="card" data-reveal>
            <h3>Healthcare &amp; Enterprise</h3>
            <ul class="chips">
              <li>HIS / HMIS</li>
              <li>FHIR / HL7</li>
              <li>EMR</li>
              <li>IBM Maximo</li>
              <li>Inventory &amp; Billing</li>
            </ul>
          </article>
        </div>
      </section>

      <section id="compliance" class="section">
        <span class="eyebrow">Compliance &amp; governance</span>
        <h2>Built for regulated delivery.</h2>
        <div class="grid grid-2">
          <article class="card" data-reveal>
            <h3>Pakistan healthcare &amp; DRAP</h3>
            <p>PHC / SHCC / MSDS 10 functional areas, DRAP licence &amp; FBR digital POS</p>
          </article>
          <article class="card" data-reveal>
            <h3>Saudi Arabia (KSA)</h3>
            <p>PDPL &amp; NPHIES-aware architecture · Send Care Home in SAR</p>
          </article>
          <article class="card" data-reveal>
            <h3>United Arab Emirates</h3>
            <p>Emirate health ICT confidentiality framework · payments in AED / USD</p>
          </article>
          <article class="card" data-reveal>
            <h3>Global clinical &amp; EAM</h3>
            <p>JCI · ECRI · ISO 55000 · FDA 21 CFR Part 11 · IBM Maximo MAS</p>
          </article>
        </div>
      </section>

      <section id="contact" class="section">
        <span class="eyebrow">Contact</span>
        <h2>Start a conversation.</h2>
        <div class="contact-card" data-reveal>
          <p class="tagline">Direct line to the Managing Director — no intermediaries.</p>
          <div class="contact-grid">
            <a class="contact-link" href="https://wa.me/923204184342" target="_blank" rel="noreferrer">
              <span>WhatsApp</span>
              <strong>+92 320 4184342</strong>
            </a>
            <a class="contact-link" href="mailto:tayyaba.qadir@gmail.com">
              <span>Email</span>
              <strong>tayyaba.qadir@gmail.com</strong>
            </a>
            <a class="contact-link" href="https://vizprosolutions.com/#top" target="_blank" rel="noreferrer">
              <span>Company</span>
              <strong>vizprosolutions.com</strong>
            </a>
          </div>
          <p class="location">Lahore, Pakistan · Serving Pakistan, KSA &amp; UAE</p>
        </div>
      </section>
    </main>

    <footer class="footer">
      <span>© Tayyaba Adnan · Managing Director, VizPro Solutions &amp; VizTech Solutions</span>
      <span>Lahore, Pakistan · Serving Pakistan, KSA &amp; UAE</span>
    </footer>

    <audio id="musicAudio" src="./media/hero-music.mp3" loop preload="auto"></audio>
    <audio id="voiceAudio" src="./media/intro-tayyaba.mp3" preload="auto"></audio>
    <script src="./app.js"></script>
  </body>
</html>
```

## 2. styles.css

```css
:root {
  --bg: #08080a;
  --surface: #121216;
  --surface-2: #17171c;
  --text: #f7f5f1;
  --muted: #a8a8b3;
  --gold: #f59e0b;
  --cyan: #06b6d4;
  --border: rgba(255, 255, 255, 0.1);
  --radius: 22px;
  --font-display: "Space Grotesk", system-ui, sans-serif;
  --font-body: "Plus Jakarta Sans", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}

* { box-sizing: border-box; }

html { scroll-behavior: smooth; }

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-body);
  line-height: 1.65;
  -webkit-font-smoothing: antialiased;
}

h1, h2, h3 { font-family: var(--font-display); letter-spacing: -0.03em; margin: 0; }
p { margin: 0; }
a { color: inherit; text-decoration: none; }
ul { margin: 0; padding: 0; list-style: none; }
.hidden { display: none !important; }
.muted { color: var(--muted); font-size: 14px; }
.location { font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--muted); }

/* nav */
.nav {
  position: sticky;
  top: 0;
  z-index: 40;
  background: rgba(8, 8, 10, 0.82);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--border);
}
.nav-inner {
  max-width: 1240px;
  margin: 0 auto;
  padding: 14px 20px;
  display: flex;
  align-items: center;
  gap: 18px;
}
.brand { font-family: var(--font-display); font-weight: 700; letter-spacing: -0.02em; }
.nav-links { display: flex; gap: 6px; margin-left: auto; flex-wrap: wrap; }
.nav-links a {
  font-family: var(--font-mono);
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--muted);
  padding: 8px 12px;
  border-radius: 999px;
  transition: color 0.2s, background 0.2s;
}
.nav-links a:hover { color: var(--gold); background: rgba(245, 158, 11, 0.1); }
.nav-toggle {
  margin-left: auto;
  display: none;
  background: transparent;
  border: 1px solid var(--border);
  color: var(--text);
  border-radius: 999px;
  padding: 8px 14px;
  font-family: var(--font-mono);
  font-size: 11px;
  text-transform: uppercase;
  cursor: pointer;
}

/* layout */
.section { max-width: 1240px; margin: 0 auto; padding: 72px 20px; }
.section h2 { font-size: clamp(28px, 4vw, 46px); line-height: 1.1; margin: 12px 0 32px; }
.eyebrow {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.18em;
  color: var(--gold);
}

/* hero */
.hero { border-bottom: 1px solid var(--border); }
.hero-grid {
  max-width: 1240px;
  margin: 0 auto;
  padding: 40px 20px 64px;
  display: grid;
  gap: 40px;
  grid-template-columns: 1fr;
}
.media-frame {
  position: relative;
  overflow: hidden;
  border-radius: 30px;
  border: 1px solid rgba(245, 158, 11, 0.28);
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.6);
  aspect-ratio: 4 / 5;
  background: #000;
}
.media { width: 100%; height: 100%; object-fit: cover; display: block; }
.badge-tag {
  position: absolute;
  top: 14px;
  right: 14px;
  font-family: var(--font-mono);
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--gold);
  border: 1px solid rgba(245, 158, 11, 0.4);
  background: rgba(8, 8, 10, 0.7);
  padding: 6px 12px;
  border-radius: 999px;
}
.chip-btn {
  position: absolute;
  bottom: 16px;
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--gold);
  border: 1px solid rgba(245, 158, 11, 0.4);
  background: rgba(8, 8, 10, 0.75);
  backdrop-filter: blur(10px);
  padding: 8px 14px;
  border-radius: 999px;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
}
.chip-btn:hover { background: var(--gold); color: #08080a; }
.chip-left { left: 16px; }
.chip-right { right: 16px; }

.hero-copy { display: flex; flex-direction: column; gap: 18px; }
.hero-copy h1 { font-size: clamp(38px, 6vw, 62px); line-height: 1; }
.role { color: var(--muted); font-weight: 600; }
.pill-row { display: flex; flex-wrap: wrap; gap: 8px; }
.pill {
  font-family: var(--font-mono);
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--gold);
  border: 1px solid rgba(245, 158, 11, 0.35);
  background: rgba(245, 158, 11, 0.1);
  padding: 7px 14px;
  border-radius: 999px;
}
.headline { font-size: clamp(20px, 2.4vw, 26px); line-height: 1.3; }
.intro { color: var(--muted); }
.stats {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  padding: 16px 0;
  margin: 0;
}
.stats dt { font-family: var(--font-display); font-weight: 700; font-size: 18px; color: var(--gold); }
.stats dd { margin: 2px 0 0; font-size: 10px; text-transform: uppercase; letter-spacing: 0.08em; color: var(--muted); max-width: 16rem; }
.cta-row { display: flex; flex-wrap: wrap; gap: 12px; }
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  padding: 14px 24px;
  font-weight: 700;
  font-size: 14px;
  border: 1px solid transparent;
  cursor: pointer;
  transition: transform 0.2s, background 0.2s, border-color 0.2s;
}
.btn:hover { transform: translateY(-1px); }
.btn-gold { background: var(--gold); color: #08080a; box-shadow: 0 12px 34px rgba(245, 158, 11, 0.28); }
.btn-ghost { background: rgba(255, 255, 255, 0.04); border-color: var(--border); color: var(--text); }
.btn-ghost:hover { border-color: rgba(245, 158, 11, 0.5); color: var(--gold); }

.voice { display: flex; flex-direction: column; gap: 12px; }
.voice-actions { display: flex; gap: 10px; flex-wrap: wrap; }
.captions { border: 1px solid var(--border); background: rgba(23, 23, 28, 0.7); border-radius: 18px; padding: 14px 16px; }
.captions-label {
  display: block;
  font-family: var(--font-mono);
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.16em;
  color: var(--gold);
  margin-bottom: 6px;
}
.captions p { font-size: 13px; min-height: 34px; color: rgba(247, 245, 241, 0.9); }

/* cards */
.grid { display: grid; gap: 18px; }
.grid-2 { grid-template-columns: 1fr; }
.grid-4 { grid-template-columns: 1fr; }
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: border-color 0.3s, transform 0.3s;
}
.card:hover { border-color: rgba(245, 158, 11, 0.5); transform: translateY(-2px); }
.card h3 { font-size: 19px; line-height: 1.25; }
.card p { color: var(--muted); font-size: 14px; }
.tagline { color: var(--cyan) !important; font-weight: 600; }
.num { font-family: var(--font-mono); font-size: 11px; color: var(--gold); letter-spacing: 0.16em; }
.kpis { display: flex; flex-direction: column; gap: 6px; margin-top: 4px; }
.kpis li {
  font-size: 12px;
  color: rgba(247, 245, 241, 0.82);
  padding-left: 16px;
  position: relative;
}
.kpis li::before { content: ""; position: absolute; left: 0; top: 7px; width: 6px; height: 6px; border-radius: 50%; background: var(--gold); }
.link { font-family: var(--font-mono); font-size: 11px; text-transform: uppercase; letter-spacing: 0.12em; color: var(--gold); margin-top: auto; }
.chips { display: flex; flex-wrap: wrap; gap: 8px; }
.chips li {
  font-family: var(--font-mono);
  font-size: 11px;
  padding: 6px 11px;
  border-radius: 999px;
  background: rgba(6, 182, 212, 0.08);
  border: 1px solid rgba(6, 182, 212, 0.28);
  color: #67dff1;
}

/* contact */
.contact-card {
  background: radial-gradient(ellipse at bottom, rgba(245, 158, 11, 0.14), transparent 75%), var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.contact-grid { display: grid; gap: 12px; grid-template-columns: 1fr; }
.contact-link {
  display: flex;
  flex-direction: column;
  gap: 2px;
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 14px 16px;
  transition: border-color 0.2s, background 0.2s;
}
.contact-link:hover { border-color: rgba(245, 158, 11, 0.5); background: rgba(245, 158, 11, 0.06); }
.contact-link span { font-family: var(--font-mono); font-size: 10px; text-transform: uppercase; letter-spacing: 0.14em; color: var(--muted); }
.contact-link strong { font-size: 14px; }

.footer {
  border-top: 1px solid var(--border);
  max-width: 1240px;
  margin: 0 auto;
  padding: 26px 20px 40px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: space-between;
  font-family: var(--font-mono);
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--muted);
}

/* reveal */
[data-reveal] { opacity: 0; transform: translateY(38px); transition: opacity 0.7s ease, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1); }
[data-reveal].is-visible { opacity: 1; transform: none; }

@media (min-width: 860px) {
  .hero-grid { grid-template-columns: 1fr 1fr; align-items: center; gap: 48px; padding: 56px 24px 80px; }
  .media-frame { aspect-ratio: 3 / 4; }
  .grid-2 { grid-template-columns: repeat(2, 1fr); }
  .grid-4 { grid-template-columns: repeat(4, 1fr); }
  .contact-grid { grid-template-columns: repeat(3, 1fr); }
  .section { padding: 92px 24px; }
}

@media (max-width: 859px) {
  .nav-toggle { display: inline-flex; }
  .nav-links { display: none; width: 100%; flex-direction: column; }
  .nav-links.open { display: flex; }
  .nav-inner { flex-wrap: wrap; }
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  [data-reveal] { opacity: 1; transform: none; transition: none; }
}
```

## 3. app.js

```javascript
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
```

---

### Notes for refinement

- Theme tokens are CSS variables at the top of styles.css (obsidian black, amber gold, cyan accents).
- All page copy is in index.html; project cards are the PROJECTS array in app.js; voiceover text is VOICE_TEXT in app.js.
- The hero plays an mp4 loop, with a still image fallback, background music and a recorded voiceover that restarts the scene so audio and motion stay in sync.
- Keep it dependency-free: no React, no build step, no external libraries.
