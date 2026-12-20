import ContactSection from "./ContactSection";
import Ecosystem from "./Ecosystem";
import Framework from "./Framework";
import Offerings from "./Offerings";
import PortfolioNav from "./PortfolioNav";
import ProfileHero from "./ProfileHero";
import Projects from "./Projects";
import ScrollReveal from "./ScrollReveal";
import Stack from "./Stack";
import { PROFILE } from "@/data/tayyabaPortfolio";

export default function PortfolioPage() {
  return (
    <div className="exec-obsidian min-h-screen bg-background font-body text-foreground antialiased">
      <PortfolioNav />
      <main>
        <ProfileHero />
        <ScrollReveal>
          <Ecosystem />
        </ScrollReveal>
        <ScrollReveal>
          <Offerings />
        </ScrollReveal>
        <ScrollReveal>
          <Projects />
        </ScrollReveal>
        <ScrollReveal>
          <Framework />
        </ScrollReveal>
        <ScrollReveal>
          <Stack />
        </ScrollReveal>
        <ScrollReveal>
          <ContactSection />
        </ScrollReveal>
      </main>
      <footer className="border-t border-border py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <span>
            © {PROFILE.name} · {PROFILE.role}
          </span>
          <span>{PROFILE.contact.location}</span>
        </div>
      </footer>
    </div>
  );
}