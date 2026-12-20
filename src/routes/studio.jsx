import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { base44 } from "@/api/base44Client";
import { usePortfolioData } from "@/lib/portfolioStore";
import PortfolioHeader from "@/components/PortfolioHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Plus, Trash2, Upload, UserCheck } from "lucide-react";

export const Route = createFileRoute("/studio")({
  head: () => ({
    meta: [
      { title: "Portfolio Content Studio | Tayyaba Adnan — ProfileMaster" },
      {
        name: "description",
        content:
          "Manage your executive profile, founder positioning, skills, selected projects, measurable results, and services.",
      },
    ],
  }),
  component: StudioEditorPage,
});

function StudioEditorPage() {
  const {
    profile,
    skills,
    projects,
    services,
    audit,
    saveProfile,
    addSkill,
    deleteSkill,
    addProject,
    deleteProject,
    addService,
    deleteService,
  } = usePortfolioData();

  const [formProfile, setFormProfile] = useState(null);
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);

  const activeProfile = formProfile || profile;

  const [newSkill, setNewSkill] = useState({
    name: "",
    category: "Application Development",
    proficiency: 92,
    evidence: "",
  });

  const [newProject, setNewProject] = useState({
    title: "",
    period: "2025",
    category: "Government Healthcare Systems",
    organization: "",
    role: "Founder & Principal .NET Architect",
    description: "",
    tools: "",
    measurable_result: "",
  });

  const [newService, setNewService] = useState({
    name: "",
    description: "",
    collaboration_fit: "",
    availability: "Available for Consultation",
  });

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    await saveProfile({
      owner_name: activeProfile.owner_name,
      headline: activeProfile.headline,
      founder_positioning: activeProfile.founder_positioning,
      introduction: activeProfile.introduction,
      location: activeProfile.location,
      phone: activeProfile.phone,
      email: activeProfile.email,
    });
    toast.success("Profile & Founder Positioning saved!");
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingPhoto(true);
    try {
      const { file_uri } = await base44.integrations.Core.UploadPrivateFile({ file });
      await saveProfile({ profile_image_url: file_uri });
      toast.success("Profile photo uploaded and saved!");
    } finally {
      setIsUploadingPhoto(false);
    }
  };

  const handleAddSkill = async (e) => {
    e.preventDefault();
    if (!newSkill.name.trim()) return;
    await addSkill({
      ...newSkill,
      proficiency: Number(newSkill.proficiency) || 90,
    });
    setNewSkill({
      name: "",
      category: "Application Development",
      proficiency: 92,
      evidence: "",
    });
    toast.success("Skill added to database!");
  };

  const handleAddProject = async (e) => {
    e.preventDefault();
    if (!newProject.title.trim()) return;
    const toolsList = newProject.tools
      ? newProject.tools
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean)
      : ["ASP.NET", "C#", "SQL Server"];
    await addProject({
      ...newProject,
      tools: toolsList,
      featured: true,
    });
    setNewProject({
      title: "",
      period: "2025",
      category: "Government Healthcare Systems",
      organization: "",
      role: "Founder & Principal .NET Architect",
      description: "",
      tools: "",
      measurable_result: "",
    });
    toast.success("Project & measurable result saved!");
  };

  const handleAddService = async (e) => {
    e.preventDefault();
    if (!newService.name.trim()) return;
    await addService(newService);
    setNewService({
      name: "",
      description: "",
      collaboration_fit: "",
      availability: "Available for Consultation",
    });
    toast.success("Consulting service saved!");
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <PortfolioHeader profile={profile} audit={audit} />

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-6">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">
              Portfolio Data & Founder Studio
            </h1>
            <p className="text-sm text-muted-foreground">
              Edit your executive details, upload a public profile photo, and manage your skills, projects, and consulting services.
            </p>
          </div>
          <Button asChild className="gap-2">
            <Link to="/">
              <UserCheck className="h-4 w-4" />
              View Public Portfolio
            </Link>
          </Button>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* 1. Core Executive Profile */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">1. Core Executive & Founder Profile</CardTitle>
              <CardDescription>
                Pre-loaded from Tayyaba_Adnan_CV_Modern_v2.pdf
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSaveProfile} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold">Full Name</label>
                    <Input
                      value={activeProfile.owner_name || ""}
                      onChange={(e) =>
                        setFormProfile({ ...activeProfile, owner_name: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold">Location</label>
                    <Input
                      value={activeProfile.location || ""}
                      onChange={(e) =>
                        setFormProfile({ ...activeProfile, location: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold">Professional Headline</label>
                  <Input
                    value={activeProfile.headline || ""}
                    onChange={(e) =>
                      setFormProfile({ ...activeProfile, headline: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold">Business Founder Positioning</label>
                  <Input
                    value={activeProfile.founder_positioning || ""}
                    onChange={(e) =>
                      setFormProfile({
                        ...activeProfile,
                        founder_positioning: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold">Executive Introduction</label>
                  <Textarea
                    rows={4}
                    value={activeProfile.introduction || ""}
                    onChange={(e) =>
                      setFormProfile({ ...activeProfile, introduction: e.target.value })
                    }
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold">Phone / WhatsApp</label>
                    <Input
                      value={activeProfile.phone || ""}
                      onChange={(e) =>
                        setFormProfile({ ...activeProfile, phone: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold">Email Address</label>
                    <Input
                      value={activeProfile.email || ""}
                      onChange={(e) =>
                        setFormProfile({ ...activeProfile, email: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold flex items-center gap-1.5">
                    <Upload className="h-3.5 w-3.5" />
                    Upload Profile Photo
                  </label>
                  <Input
                    type="file"
                    accept="image/*"
                    disabled={isUploadingPhoto}
                    onChange={handlePhotoUpload}
                  />
                </div>

                <Button type="submit" className="w-full">
                  Save Executive Profile
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* 2. Add Project */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">2. Add Project & Measurable Result</CardTitle>
              <CardDescription>
                Add new healthcare MIS or enterprise case studies ({projects.length} active)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <form onSubmit={handleAddProject} className="space-y-3.5">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">Project Title</label>
                    <Input
                      placeholder="e.g., Provincial Telemedicine Portal"
                      value={newProject.title}
                      onChange={(e) =>
                        setNewProject({ ...newProject, title: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">Organization</label>
                    <Input
                      placeholder="e.g., HISDU — Government of Punjab"
                      value={newProject.organization}
                      onChange={(e) =>
                        setNewProject({ ...newProject, organization: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">Your Role</label>
                    <Input
                      value={newProject.role}
                      onChange={(e) =>
                        setNewProject({ ...newProject, role: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">Tools (comma-separated)</label>
                    <Input
                      placeholder="ASP.NET, C#, Angular, SQL Server"
                      value={newProject.tools}
                      onChange={(e) =>
                        setNewProject({ ...newProject, tools: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Work Details</label>
                  <Textarea
                    rows={2}
                    placeholder="Describe system modules and architecture..."
                    value={newProject.description}
                    onChange={(e) =>
                      setNewProject({ ...newProject, description: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Measurable Result</label>
                  <Input
                    placeholder="e.g., Cut hospital reporting turnaround by 65%"
                    value={newProject.measurable_result}
                    onChange={(e) =>
                      setNewProject({
                        ...newProject,
                        measurable_result: e.target.value,
                      })
                    }
                  />
                </div>
                <Button type="submit" className="w-full gap-2">
                  <Plus className="h-4 w-4" />
                  Add Project to Portfolio
                </Button>
              </form>

              <div className="max-h-44 overflow-y-auto space-y-2 border-t border-border pt-3">
                {projects.slice(0, 5).map((p, idx) => (
                  <div
                    key={p.id || idx}
                    className="flex items-center justify-between rounded-lg bg-secondary/50 px-3 py-2 text-xs"
                  >
                    <span className="font-medium truncate">{p.title}</span>
                    {p.id && (
                      <button
                        type="button"
                        onClick={() => deleteProject(p.id)}
                        className="text-destructive hover:opacity-80 p-1"
                        title="Remove Project"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* 3. Add Skill */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">3. Technical Skills ({skills.length})</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <form onSubmit={handleAddSkill} className="space-y-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">Skill Name</label>
                    <Input
                      placeholder="e.g., .NET Core Microservices"
                      value={newSkill.name}
                      onChange={(e) =>
                        setNewSkill({ ...newSkill, name: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">Category</label>
                    <Input
                      value={newSkill.category}
                      onChange={(e) =>
                        setNewSkill({ ...newSkill, category: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Project Evidence</label>
                  <Input
                    placeholder="Where you used this skill..."
                    value={newSkill.evidence}
                    onChange={(e) =>
                      setNewSkill({ ...newSkill, evidence: e.target.value })
                    }
                  />
                </div>
                <Button type="submit" variant="secondary" className="w-full gap-2">
                  <Plus className="h-4 w-4" />
                  Add Skill
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* 4. Add Service */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                4. Consulting & Business Services ({services.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <form onSubmit={handleAddService} className="space-y-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Service Name</label>
                  <Input
                    placeholder="e.g., Enterprise SQL Server Performance Audit"
                    value={newService.name}
                    onChange={(e) =>
                      setNewService({ ...newService, name: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Description</label>
                  <Input
                    placeholder="Deliverables and business value..."
                    value={newService.description}
                    onChange={(e) =>
                      setNewService({ ...newService, description: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Collaboration Fit</label>
                  <Input
                    placeholder="e.g., Hospitals, Ministries, Enterprise IT"
                    value={newService.collaboration_fit}
                    onChange={(e) =>
                      setNewService({
                        ...newService,
                        collaboration_fit: e.target.value,
                      })
                    }
                  />
                </div>
                <Button type="submit" variant="secondary" className="w-full gap-2">
                  <Plus className="h-4 w-4" />
                  Add Consulting Service
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}