import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Code2, Copy, Mail, MapPin, Phone, Send } from "lucide-react";

export default function ServicesAndContact({ profile, services }) {
  const [inquiry, setInquiry] = useState({
    name: "",
    organization: "",
    email: "",
    service_interest: "Enterprise .NET & MVC Application Architecture",
    message: "",
  });
  const [submittedInquiries, setSubmittedInquiries] = useState([]);

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    if (!inquiry.name.trim() || !inquiry.email.trim()) {
      toast.error("Please enter your name and email address.");
      return;
    }
    setSubmittedInquiries((prev) => [
      {
        ...inquiry,
        id: Date.now(),
        submitted_at: "Just now",
      },
      ...prev,
    ]);
    setInquiry({
      name: "",
      organization: "",
      email: "",
      service_interest: "Enterprise .NET & MVC Application Architecture",
      message: "",
    });
    toast.success("Collaboration inquiry recorded for Tayyaba Adnan!");
  };

  return (
    <section id="contact-section" className="bg-secondary/30 border-t border-border py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-6">
          <div className="flex items-center gap-2.5">
            <div className="h-6 w-1.5 rounded-full bg-primary" />
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
                Available Services & Collaboration Fit
              </h2>
              <p className="text-sm text-muted-foreground">
                Tech Development & Business Consulting engagements tailored for enterprise & public-sector teams.
              </p>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {services.map((svc, idx) => (
              <Card key={svc.id || idx} className="border-border bg-card">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <Badge className="bg-primary/10 text-primary hover:bg-primary/15 text-xs">
                      {svc.availability}
                    </Badge>
                    <Code2 className="h-4 w-4 text-primary" />
                  </div>
                  <CardTitle className="font-display text-lg pt-2">{svc.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {svc.description}
                  </p>
                  <div className="rounded-lg bg-secondary/60 p-3 text-xs">
                    <span className="font-bold text-foreground">Collaboration Fit: </span>
                    <span className="text-muted-foreground">{svc.collaboration_fit}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-start pt-4">
          <Card className="lg:col-span-5 border-primary/40 bg-card/90 text-foreground shadow-[0_0_30px_rgba(11,217,139,0.1)]">
            <CardHeader>
              <CardTitle className="font-display text-2xl text-primary">
                Direct Business & Networking Contact
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Reach out directly for enterprise .NET consulting, healthcare MIS leadership, or database architecture.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-xl border border-primary/25 bg-background/80 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-accent" />
                    <div>
                      <div className="text-[11px] uppercase text-muted-foreground">
                        Email Address
                      </div>
                      <div className="text-sm font-semibold text-foreground">{profile.email}</div>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => {
                      if (typeof navigator !== "undefined" && navigator.clipboard) {
                        navigator.clipboard.writeText(profile.email);
                      }
                      toast.success("Email copied!");
                    }}
                    className="h-8 px-2.5 text-xs"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </Button>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-border">
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-accent" />
                    <div>
                      <div className="text-[11px] uppercase text-muted-foreground">
                        Phone / WhatsApp
                      </div>
                      <div className="text-sm font-semibold text-foreground">{profile.phone}</div>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => {
                      if (typeof navigator !== "undefined" && navigator.clipboard) {
                        navigator.clipboard.writeText(profile.phone);
                      }
                      toast.success("Phone number copied!");
                    }}
                    className="h-8 px-2.5 text-xs"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </Button>
                </div>

                <div className="flex items-center gap-3 pt-2 border-t border-border">
                  <MapPin className="h-5 w-5 text-accent" />
                  <div>
                    <div className="text-[11px] uppercase text-muted-foreground">
                      Base Location & Markets
                    </div>
                    <div className="text-sm font-semibold text-foreground">
                      {profile.location} · Serving {profile.regions_served || "Pakistan & Saudi Arabia"}
                    </div>
                  </div>
                </div>
              </div>

              {profile.response_sla && (
                <div className="rounded-xl border border-primary/30 bg-primary/10 px-4 py-2.5 text-xs font-medium text-primary">
                  ✓ {profile.response_sla}
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="lg:col-span-7 border-border">
            <CardHeader>
              <CardTitle className="text-lg">Send a Business or Consulting Inquiry</CardTitle>
              <CardDescription>
                Share your project scope or partnership opportunity with {profile.owner_name}.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <form onSubmit={handleInquirySubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold">Your Name *</label>
                    <Input
                      placeholder="e.g., Dr. Kamran Ahmed"
                      value={inquiry.name}
                      onChange={(e) => setInquiry({ ...inquiry, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold">Organization / Company</label>
                    <Input
                      placeholder="e.g., Healthcare Department / Enterprise IT"
                      value={inquiry.organization}
                      onChange={(e) =>
                        setInquiry({ ...inquiry, organization: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold">Work Email *</label>
                    <Input
                      type="email"
                      placeholder="name@organization.com"
                      value={inquiry.email}
                      onChange={(e) => setInquiry({ ...inquiry, email: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold">Collaboration Focus</label>
                    <Input
                      value={inquiry.service_interest}
                      onChange={(e) =>
                        setInquiry({ ...inquiry, service_interest: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold">Project or Opportunity Details</label>
                  <Textarea
                    rows={3}
                    placeholder="Describe the system, timeline, or consulting requirement..."
                    value={inquiry.message}
                    onChange={(e) => setInquiry({ ...inquiry, message: e.target.value })}
                  />
                </div>
                <Button type="submit" className="w-full gap-2">
                  <Send className="h-4 w-4" />
                  Send Collaboration Request
                </Button>
              </form>

              {submittedInquiries.length > 0 && (
                <div className="mt-4 rounded-xl border border-primary/20 bg-secondary/50 p-4 space-y-2">
                  <div className="text-xs font-bold text-primary">
                    Recent Inquiries Logged ({submittedInquiries.length})
                  </div>
                  {submittedInquiries.map((item) => (
                    <div
                      key={item.id}
                      className="text-xs text-foreground border-t border-border pt-2 flex justify-between"
                    >
                      <span>
                        <strong>{item.name}</strong> ({item.organization || "Direct"}) —{" "}
                        {item.service_interest}
                      </span>
                      <span className="text-muted-foreground">{item.submitted_at}</span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}