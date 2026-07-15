import { useState } from "react";
import { z } from "zod";
import { PageHero } from "@/components/PageHero";
import { Mail, MapPin, Phone, Send, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const schema = z.object({
  name: z.string().trim().min(2, "Name is too short").max(80),
  email: z.string().trim().email("Please enter a valid email").max(160),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  projectType: z.string().max(60).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Tell us a little more").max(1200),
});

// Endpoint for the PHP mailer hosted alongside this site on Hostinger
const CONTACT_ENDPOINT = "https://qimaengineering.com/contact.php";

export default function Contact() {
  const [submitting, setSubmitting] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [submittedName, setSubmittedName] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const result = schema.safeParse(data);
    if (!result.success) {
      toast.error(result.error.issues[0]?.message ?? "Please check your inputs");
      return;
    }

    setSubmitting(true);
    try {
      // Combine the extra fields into the message body since contact.php
      // only expects name / email / message.
      const combinedMessage = [
        result.data.company ? `Company: ${result.data.company}` : null,
        result.data.phone ? `Phone: ${result.data.phone}` : null,
        result.data.projectType ? `Project type: ${result.data.projectType}` : null,
        "",
        result.data.message,
      ]
        .filter((line) => line !== null)
        .join("\n");

      const res = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: result.data.name,
          email: result.data.email,
          message: combinedMessage,
        }),
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.message || "Could not send your request. Please try again.");
      }

      toast.success("Message sent successfully");
      setSubmittedName(result.data.name);
      setConfirmOpen(true);
      form.reset();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not send your request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about your project."
        description="Send us your brief and we'll reply within one business day to schedule a free consultation."
      />

      <section className="container-tight grid gap-12 py-20 md:grid-cols-[1fr_1.4fr] md:py-28">
        <aside className="space-y-8">
          <div>
            <h2 className="text-2xl font-bold">Get in touch</h2>
            <p className="mt-3 text-muted-foreground">Reach out by phone and email.</p>
          </div>
          <ul className="space-y-5 text-sm">
            <li className="flex gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-accent text-accent-foreground"><MapPin className="h-5 w-5" /></span>
              <div>
                <p className="font-semibold">Noida</p>
                <p className="text-muted-foreground">Sector-143, Advant Navis Business Park, Uttar Pradesh, PIN- 201304, India</p>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-accent text-accent-foreground"><Mail className="h-5 w-5" /></span>
              <div>
                <p className="font-semibold">Email</p>
                <a href="mailto:info@qimaengineering.com" className="text-muted-foreground hover:text-accent">info@qimaengineering.com</a>
                <br />
                <a href="mailto:contact@qimaengineering.com" className="text-muted-foreground hover:text-accent">contact@qimaengineering.com</a>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-accent text-accent-foreground"><Phone className="h-5 w-5" /></span>
              <div>
                <p className="font-semibold">Phone</p>
                <p className="text-muted-foreground">+919690265562</p>
              </div>
            </li>
          </ul>
        </aside>

        <div id="demo" className="scroll-mt-24 rounded-2xl border border-border bg-card p-8 shadow-card md:p-10">
          <h2 className="text-2xl font-bold">Request a Demo / Consultation</h2>
          <p className="mt-2 text-sm text-muted-foreground">Tell us a bit about your project. All fields with * are required.</p>
          <form onSubmit={onSubmit} className="mt-6 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field name="name" label="Full name *" placeholder="Your name" />
              <Field name="email" label="Email *" type="email" placeholder="you@company.com" />
              <Field name="company" label="Company" placeholder="(optional)" />
              <Field name="phone" label="Phone" placeholder="+974…" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium">Project type</label>
              <select name="projectType" className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-accent">
                <option value="">Select…</option>
                <option>Residential</option>
                <option>Commercial</option>
                <option>Hospitality</option>
                <option>Cultural / Public</option>
                <option>Master Planning</option>
                <option>Consultancy only</option>
              </select>
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium">Tell us about the project *</label>
              <textarea
                name="message"
                rows={5}
                maxLength={1200}
                placeholder="Site, scale, timeline, what you need from us…"
                className="w-full resize-y rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-accent"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90 disabled:opacity-60"
            >
              {submitting ? "Sending…" : <>Send request <Send className="h-4 w-4" /></>}
            </button>
          </form>
        </div>
      </section>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <div className="mx-auto mb-2 grid h-14 w-14 place-items-center rounded-full bg-gradient-accent text-accent-foreground">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <DialogTitle className="text-center text-2xl">Request received</DialogTitle>
            <DialogDescription className="text-center">
              {submittedName ? `Thanks, ${submittedName}!` : "Thank you!"} Your request has been sent to our team at{" "}
              <span className="font-medium text-foreground">info@qimaengineering.com</span> or <span className="font-medium text-foreground">contact@qimaengineering.com</span>. We'll be in touch within one business day.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="sm:justify-center">
            <button
              type="button"
              onClick={() => setConfirmOpen(false)}
              className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
            >
              Close
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

function Field({ name, label, type = "text", placeholder }: { name: string; label: string; type?: string; placeholder?: string }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium">{label}</label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none transition focus:border-accent"
      />
    </div>
  );
}
