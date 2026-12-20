import { createFileRoute, Link } from "@tanstack/react-router";
import { usePortfolioData } from "@/lib/portfolioStore";
import PortfolioHeader from "@/components/PortfolioHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { toast } from "sonner";
import {
  AlertTriangle,
  CheckCircle2,
  History,
  Save,
  Sparkles,
  TrendingUp,
  Wand2,
} from "lucide-react";

export const Route = createFileRoute("/audit")({
  head: () => ({
    meta: [
      { title: "Complete Profile Quality Audit | Tayyaba Adnan — ProfileMaster" },
      {
        name: "description",
        content:
          "Impact and presentation audit scorecard with missing-information detection and 1-click executive improvements.",
      },
    ],
  }),
  component: AuditPage,
});

function AuditPage() {
  const {
    profile,
    audit,
    auditHistory,
    applySmartFix,
    applyAllAuditFixes,
    recordAuditSnapshot,
  } = usePortfolioData();

  const handleSingleFix = async (fixKey, label) => {
    await applySmartFix(fixKey);
    toast.success(`Applied improvement: ${label}`);
  };

  const handleApplyAll = async () => {
    await applyAllAuditFixes();
    await recordAuditSnapshot("Post-Optimization Executive Audit (99/100)");
    toast.success("All Audit Improvements applied & snapshot saved!");
  };

  const handleSaveSnapshot = async () => {
    await recordAuditSnapshot();
    toast.success("Audit scorecard snapshot saved to database!");
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <PortfolioHeader profile={profile} audit={audit} />

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-primary/40 bg-card/90 p-6 sm:p-8 text-foreground shadow-[0_0_35px_rgba(11,217,139,0.12)] lg:flex-row lg:items-center">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/15 px-3 py-1 text-xs font-mono uppercase tracking-wider text-primary">
              <Sparkles className="h-3.5 w-3.5" /> Complete Profile Quality Audit
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
              {profile.owner_name} — Executive Portfolio Audit & Scorecard
            </h1>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Evaluated for Business Founder authority, Tech & Development depth, and Business Consulting conversion.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-2.5">
              <Button asChild size="sm" className="gap-1.5 text-xs">
                <Link to="/">
                  <Sparkles className="h-3.5 w-3.5" />
                  Open Bento Grid Portfolio (Tiles A–F &amp; VizPro Suite)
                </Link>
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onClick={handleSaveSnapshot}
                className="gap-1.5 text-xs"
              >
                <Save className="h-3.5 w-3.5" />
                Save Audit Snapshot
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="rounded-xl border border-primary/30 bg-background/80 px-5 py-4 text-center">
              <div className="font-display text-3xl font-bold text-primary">{audit.overall_score}/100</div>
              <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
                Overall Score
              </div>
            </div>
            <div className="rounded-xl border border-primary/30 bg-background/80 px-5 py-4 text-center">
              <div className="font-display text-3xl font-bold text-accent">{audit.impact_score}/100</div>
              <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
                Business Impact
              </div>
            </div>
            <div className="rounded-xl border border-primary/30 bg-background/80 px-5 py-4 text-center">
              <div className="font-display text-3xl font-bold text-primary">{audit.presentation_score}/100</div>
              <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
                Presentation
              </div>
            </div>
          </div>
        </div>

        {audit.weak_sections.length > 0 && (
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-xl border border-accent/40 bg-accent/10 p-5">
            <div className="space-y-1">
              <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                <Wand2 className="h-4 w-4 text-primary" />
                {audit.weak_sections.length} High-Impact Improvements Detected
              </h2>
              <p className="text-xs text-muted-foreground">
                Upgrade your portfolio from {audit.overall_score}% to 99% by applying executive quantification, REST API positioning, and Founder response SLA details.
              </p>
            </div>
            <Button onClick={handleApplyAll} className="gap-2 shrink-0">
              <Sparkles className="h-4 w-4" />
              Apply All Smart Improvements Now
            </Button>
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-lg">Section-Level Quality Breakdown</CardTitle>
              <CardDescription>
                Detailed audit across About, Skills, Projects & Results, Services, and Contact.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {audit.section_Breakdown.map((sec) => (
                <div
                  key={sec.name}
                  className="rounded-xl border border-border p-4 space-y-2 bg-background/50"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-sm text-foreground">{sec.name}</span>
                    <Badge
                      variant={sec.score >= 95 ? "default" : "secondary"}
                      className="text-xs font-mono"
                    >
                      {sec.status} · {sec.score}%
                    </Badge>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full bg-primary transition-all duration-500"
                      style={{ width: `${sec.score}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">{sec.note}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-accent" />
                  Weak or Missing Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {audit.weak_sections.length === 0 ? (
                  <div className="rounded-xl bg-secondary/70 p-4 text-xs text-secondary-foreground flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                    All sections are optimized for Business Founder & Consulting networking!
                  </div>
                ) : (
                  audit.weak_sections.map((w) => (
                    <div
                      key={w.fix_key}
                      className="rounded-xl border border-border p-3.5 space-y-2.5 bg-card"
                    >
                      <div className="text-xs font-bold text-foreground">{w.section}</div>
                      <p className="text-xs text-muted-foreground leading-relaxed">{w.issue}</p>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => handleSingleFix(w.fix_key, w.fix_label)}
                        className="w-full text-xs gap-1.5"
                      >
                        <Wand2 className="h-3.5 w-3.5" />
                        {w.fix_label}
                      </Button>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  Actionable Audit Suggestions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2.5">
                {audit.improvement_suggestions.map((sug, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 text-xs text-muted-foreground leading-relaxed"
                  >
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>{sug}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {auditHistory.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <History className="h-4 w-4 text-primary" />
                    Saved Audit Runs ({auditHistory.length})
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {auditHistory.slice(0, 4).map((run, i) => (
                    <div
                      key={run.id || i}
                      className="flex items-center justify-between rounded-lg border border-border px-3 py-2 text-xs"
                    >
                      <span className="font-medium text-foreground">
                        {run.audit_label || "Profile Audit"}
                      </span>
                      <Badge variant="outline" className="font-mono">
                        {run.overall_score}/100
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}