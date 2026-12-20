import { useState } from "react";
import { motion } from "framer-motion";
import { Image } from "@/components/ui/image";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Calendar, Linkedin, Mail, MessageCircle, Send } from "lucide-react";

export default function Contact({ contact, portraitUrl, personaName }) {
  const [clientName, setClientName] = useState("");
  const [systemScope, setSystemScope] = useState(
    "VizMedCare 360° / Custom .NET Architecture"
  );

  const handleScheduleCall = (e) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Assalam-o-Alaikum Tayyaba Adnan (VizPro Solutions)! I am ${
        clientName || "an Enterprise Client"
      } and would like to schedule a 30-Min Technical Discovery Call regarding: ${systemScope}.`
    );
    window.open(`${contact.whatsappUrl}?text=${msg}`, "_blank");
    toast.success("Opening 30-Min Technical Call booking on WhatsApp!");
  };

  return (
    <section id="contact-section" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2.5rem] border-2 border-primary/35 bg-card p-8 sm:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.06)]">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            {/* LEFT SIDE: "Planning an Enterprise Engineering Initiative?" + Interactive Booking Form & Embossed Pills */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="space-y-2">
                <div className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary">
                  LET&apos;S WORK TOGETHER // TECHNICAL CONSULTATION
                </div>
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground leading-[1.08]">
                  Planning an Enterprise Engineering Initiative?
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  Let&apos;s review your system bottlenecks, Healthcare MIS or .NET architecture blueprint, or upcoming VizPro product deployment.
                </p>
              </div>

              {/* Interactive Meeting Booking Form ("Schedule 30-Min Technical Call") */}
              <form
                onSubmit={handleScheduleCall}
                className="grid gap-3 sm:grid-cols-3 rounded-2xl border border-border bg-secondary/70 p-3.5"
              >
                <Input
                  placeholder="Your Name / Organization"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="bg-card h-11 text-xs"
                />
                <Input
                  placeholder="System / Product Scope"
                  value={systemScope}
                  onChange={(e) => setSystemScope(e.target.value)}
                  className="bg-card h-11 text-xs"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-xs font-extrabold text-primary-foreground shadow-lg hover:opacity-90 transition"
                >
                  <Calendar className="h-4 w-4" />
                  Schedule 30-Min Technical Call
                </button>
              </form>

              {/* Clean, Embossed Pill-Shaped Contact Links */}
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-1">
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-3 rounded-full border border-border bg-secondary/70 px-5 py-3.5 text-xs sm:text-sm font-bold text-foreground shadow-sm hover:bg-primary hover:text-primary-foreground transition"
                >
                  <Mail className="h-4 w-4 text-primary" />
                  <span>{contact.email}</span>
                </a>

                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 rounded-full border border-border bg-secondary/70 px-5 py-3.5 text-xs sm:text-sm font-bold text-foreground shadow-sm hover:bg-primary hover:text-primary-foreground transition"
                >
                  <Linkedin className="h-4 w-4 text-primary" />
                  <span>{contact.instagram}</span>
                </a>

                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-primary px-6 py-3.5 text-xs sm:text-sm font-extrabold text-primary-foreground shadow-md hover:opacity-90 transition"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp: {contact.whatsappNumber}</span>
                </a>
              </div>

              {/* Name and Designation Footer */}
              <div className="pt-5 border-t border-border space-y-1">
                <div className="font-display text-lg font-bold text-foreground">
                  {personaName}
                </div>
                <p className="text-xs text-muted-foreground">
                  {contact.designationFooter} · {contact.location}
                </p>
              </div>
            </motion.div>

            {/* RIGHT SIDE: 3D Pixar Animated Software Engineer Avatar Balancing the Layout */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-5 flex justify-center"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-full max-w-sm overflow-hidden rounded-[2.25rem] border-2 border-primary/35 bg-card p-2 shadow-[0_12px_40px_rgba(16,185,129,0.14)]"
              >
                <Image
                  src={portraitUrl}
                  alt={`${personaName} 3D Animated Engineer Avatar`}
                  className="h-[380px] sm:h-[420px] w-full rounded-[1.85rem] object-cover object-top"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}