import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(160),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  projectType: z.string().max(60).optional().or(z.literal("")),
  message: z.string().trim().min(10).max(1200),
});

function esc(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
}

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

export const Route = createFileRoute("/api/send-demo")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return json({ ok: false, error: "Invalid JSON" });
        }
        const parsed = schema.safeParse(body);
        if (!parsed.success) {
          return json({ ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input" });
        }
        const d = parsed.data;

        const LOVABLE_API_KEY = process.env.LOVABLE_API_KEY;
        const RESEND_API_KEY = process.env.RESEND_API_KEY;
        if (!LOVABLE_API_KEY || !RESEND_API_KEY) {
          console.error("Email service not configured");
          return json({ ok: false, error: "Email service is not configured yet." });
        }

        const html = `
          <h2>New Demo / Consultation Request</h2>
          <p><strong>Name:</strong> ${esc(d.name)}</p>
          <p><strong>Email:</strong> ${esc(d.email)}</p>
          <p><strong>Company:</strong> ${esc(d.company || "—")}</p>
          <p><strong>Phone:</strong> ${esc(d.phone || "—")}</p>
          <p><strong>Project type:</strong> ${esc(d.projectType || "—")}</p>
          <p><strong>Message:</strong></p>
          <p style="white-space:pre-wrap">${esc(d.message)}</p>
        `;

        try {
          const res = await fetch("https://connector-gateway.lovable.dev/resend/emails", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${LOVABLE_API_KEY}`,
              "X-Connection-Api-Key": RESEND_API_KEY,
            },
            body: JSON.stringify({
              from: "Qima Website <onboarding@resend.dev>",
              to: ["qimaengineering@gmail.com"],
              reply_to: d.email,
              subject: `New demo request from ${d.name}`,
              html,
            }),
          });

          if (!res.ok) {
            const text = await res.text();
            console.error("Resend error", res.status, text);
            return json({ ok: false, error: "Email delivery is currently unavailable. Please try again later." });
          }

          // Send confirmation email to the user (fire-and-forget — don't fail the request if this errors)
          const confirmationHtml = `
            <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; color: #1a1a1a;">
              <h2 style="color: #0a0a0a;">Thank you, ${esc(d.name)}!</h2>
              <p>We've received your enquiry and our team at <strong>Qima Engineering</strong> will reach out to you shortly — usually within one business day.</p>
              <p style="margin-top: 16px;"><strong>Here's a copy of what you sent us:</strong></p>
              <div style="background: #f6f6f6; border-radius: 8px; padding: 16px; margin-top: 8px;">
                <p style="margin: 0 0 8px;"><strong>Project type:</strong> ${esc(d.projectType || "—")}</p>
                <p style="margin: 0 0 8px;"><strong>Company:</strong> ${esc(d.company || "—")}</p>
                <p style="margin: 0 0 8px;"><strong>Message:</strong></p>
                <p style="white-space: pre-wrap; margin: 0;">${esc(d.message)}</p>
              </div>
              <p style="margin-top: 24px;">If you need to add anything, just reply to this email.</p>
              <p style="margin-top: 24px; color: #666;">— Qima Engineering<br/>qimaengineering@gmail.com</p>
            </div>
          `;

          try {
            const confirmRes = await fetch("https://connector-gateway.lovable.dev/resend/emails", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${LOVABLE_API_KEY}`,
                "X-Connection-Api-Key": RESEND_API_KEY,
              },
              body: JSON.stringify({
                from: "Qima Engineering <onboarding@resend.dev>",
                to: [d.email],
                reply_to: "qimaengineering@gmail.com",
                subject: "We've received your enquiry — Qima Engineering",
                html: confirmationHtml,
              }),
            });
            if (!confirmRes.ok) {
              console.error("Resend confirmation error", confirmRes.status, await confirmRes.text());
            }
          } catch (confirmErr) {
            console.error("Confirmation email error", confirmErr);
          }

          return json({ ok: true });

        } catch (error) {
          console.error("Email route error", error);
          return json({ ok: false, error: "Email delivery is currently unavailable. Please try again later." });
        }
      },
    },
  },
});
