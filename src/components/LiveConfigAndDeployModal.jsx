import { useState } from "react";
import { SITE_CONTENT } from "@/data/content";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import {
  Copy,
  Plus,
  Sparkles,
  Trash2,
  Wand2,
  X,
} from "lucide-react";

export default function LiveConfigAndDeployModal({
  isOpen,
  onClose,
  skills = [],
  onAddSkill,
  onDeleteSkill,
}) {
  const [activeTab, setActiveTab] = useState("prompts"); // "prompts" | "skills" | "improvements"
  const [skillName, setSkillName] = useState("");
  const [skillCat, setSkillCat] = useState("Core .NET Engineering");
  const [skillPct, setSkillPct] = useState(95);

  if (!isOpen) return null;

  const handleCreateSkill = async (e) => {
    e.preventDefault();
    if (!skillName.trim()) return;
    await onAddSkill({
      name: skillName.trim(),
      category: skillCat,
      proficiency: Number(skillPct) || 95,
      evidence: "Added via Live Portfolio Studio",
    });
    setSkillName("");
    toast.success(`Added "${skillName}" to your Skills Bento!`);
  };

  const copyText = (text, label) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
    }
    toast.success(`${label} copied to clipboard!`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="2 Master Prompts & Live Skills Studio"
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/85 p-4 backdrop-blur-md"
    >
      <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-2 border-primary/60 bg-card p-6 text-foreground shadow-[0_0_60px_rgba(245,158,11,0.25)] space-y-6">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div>
            <Badge className="bg-primary/20 text-primary font-mono text-xs">
              ANAS LATIF / ONLINE KRLO STYLE ARCHITECTURE + LIVE EDITOR
            </Badge>
            <h2 className="mt-1 font-display text-2xl font-bold">
              2 Master Prompts (Avatar + Website) & Live Skills Editor
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-secondary p-2 text-muted-foreground hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: "prompts", label: "1. 2 Master Prompts (Avatar + Website)" },
            { id: "skills", label: `2. + Add / Edit Skills (${skills.length})` },
            { id: "improvements", label: "3. 5 Strategic Improvements" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                activeTab === t.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* TAB 1: THE 2 MASTER PROMPTS */}
        {activeTab === "prompts" && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-primary/40 bg-background/90 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold uppercase text-primary flex items-center gap-1.5">
                  <Wand2 className="h-4 w-4" />
                  PROMPT 01 // PIXAR 3D AVATAR GENERATION PROMPT (MIDJOURNEY / DALL-E)
                </span>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() =>
                    copyText(SITE_CONTENT.twoMasterPrompts.avatarPrompt, "Avatar Prompt")
                  }
                  className="gap-1.5 text-xs"
                >
                  <Copy className="h-3.5 w-3.5" /> Copy Prompt 1
                </Button>
              </div>
              <p className="font-mono text-xs text-muted-foreground leading-relaxed bg-secondary/50 p-3.5 rounded-xl">
                {SITE_CONTENT.twoMasterPrompts.avatarPrompt}
              </p>
            </div>

            <div className="rounded-2xl border border-primary/40 bg-background/90 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold uppercase text-primary flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4" />
                  PROMPT 02 // FULL DARK LUXURY BENTO WEBSITE PROMPT
                </span>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() =>
                    copyText(SITE_CONTENT.twoMasterPrompts.websitePrompt, "Website Prompt")
                  }
                  className="gap-1.5 text-xs"
                >
                  <Copy className="h-3.5 w-3.5" /> Copy Prompt 2
                </Button>
              </div>
              <p className="font-mono text-xs text-muted-foreground leading-relaxed bg-secondary/50 p-3.5 rounded-xl">
                {SITE_CONTENT.twoMasterPrompts.websitePrompt}
              </p>
            </div>
          </div>
        )}

        {/* TAB 2: LIVE SKILLS EDITOR */}
        {activeTab === "skills" && (
          <div className="space-y-5">
            <form
              onSubmit={handleCreateSkill}
              className="grid gap-3 sm:grid-cols-4 rounded-2xl border border-primary/30 bg-background/80 p-4"
            >
              <div className="sm:col-span-2">
                <label className="text-[11px] font-mono uppercase text-muted-foreground">
                  Skill / Technology Name
                </label>
                <Input
                  placeholder="e.g., IBM Maximo MAS, .NET 8, Power BI"
                  value={skillName}
                  onChange={(e) => setSkillName(e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-[11px] font-mono uppercase text-muted-foreground">
                  Category
                </label>
                <Input
                  value={skillCat}
                  onChange={(e) => setSkillCat(e.target.value)}
                  className="mt-1"
                />
              </div>
              <div className="flex flex-col justify-end">
                <Button type="submit" className="w-full gap-1.5 font-bold">
                  <Plus className="h-4 w-4" /> Add Skill
                </Button>
              </div>
            </form>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {skills.map((sk, idx) => (
                <div
                  key={sk.id || idx}
                  className="flex items-center justify-between rounded-xl border border-border bg-background/60 px-3.5 py-2.5 text-xs"
                >
                  <div>
                    <div className="font-bold text-foreground">{sk.name}</div>
                    <div className="text-[11px] text-muted-foreground">{sk.category}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="font-mono">
                      {sk.proficiency || 92}%
                    </Badge>
                    {sk.id && (
                      <button
                        type="button"
                        onClick={() => onDeleteSkill(sk.id)}
                        className="text-muted-foreground hover:text-destructive p-1"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: 5 IMPROVEMENTS */}
        {activeTab === "improvements" && (
          <div className="space-y-3">
            {SITE_CONTENT.fiveImprovements.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-background/80 p-4 space-y-1"
              >
                <div className="flex items-center gap-2 text-sm font-bold text-primary">
                  <Sparkles className="h-4 w-4" />
                  {item.title}
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}