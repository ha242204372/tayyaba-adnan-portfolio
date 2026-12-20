import { Link, useLocation } from "@tanstack/react-router";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  Download,
  LayoutDashboard,
  Share2,
  Sparkles,
  UserCheck,
} from "lucide-react";

export default function PortfolioHeader({ profile, audit, onExportStandalone }) {
  const location = useLocation();
  const pathname = location.pathname;

  const handleCopyShareLink = () => {
    const url = typeof window !== "undefined" ? window.location.origin : "";
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(url);
    }
    toast.success("Public Portfolio Link copied to clipboard!");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground font-display font-bold text-lg shadow-sm">
            TA
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-heading text-sm font-bold tracking-tight text-foreground">
                {profile.owner_name}
              </span>
              <Badge variant="secondary" className="text-[11px] font-mono">
                Audit: {audit.overall_score}/100
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground hidden sm:block">
              Business Founder · Tech & Development · Enterprise Consulting
            </p>
          </div>
        </Link>

        {/* Route Navigation */}
        <nav className="flex items-center gap-1.5 rounded-xl bg-secondary p-1">
          <Link
            to="/"
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
              pathname === "/"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-secondary-foreground hover:bg-background/60"
            }`}
          >
            <UserCheck className="h-3.5 w-3.5" />
            Public Portfolio
          </Link>
          <Link
            to="/audit"
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
              pathname === "/audit"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-secondary-foreground hover:bg-background/60"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Quality Audit ({audit.overall_score}%)
            {audit.weak_sections.length > 0 && (
              <span className="ml-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground">
                {audit.weak_sections.length}
              </span>
            )}
          </Link>
          <Link
            to="/studio"
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
              pathname === "/studio"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-secondary-foreground hover:bg-background/60"
            }`}
          >
            <LayoutDashboard className="h-3.5 w-3.5" />
            Edit Profile Studio
          </Link>
        </nav>

        {/* Quick Actions */}
        <div className="flex items-center gap-2">
          {onExportStandalone && (
            <Button
              variant="outline"
              size="sm"
              onClick={onExportStandalone}
              className="text-xs gap-1.5"
              title="Download Standalone Single-File HTML Portfolio"
            >
              <Download className="h-3.5 w-3.5 text-primary" />
              <span className="hidden md:inline">Standalone HTML</span>
            </Button>
          )}
          <Button size="sm" onClick={handleCopyShareLink} className="text-xs gap-1.5">
            <Share2 className="h-3.5 w-3.5" />
            Share Profile
          </Button>
        </div>
      </div>
    </header>
  );
}