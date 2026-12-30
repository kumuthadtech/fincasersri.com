import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { SiteLayout, PageHero } from "@/components/SiteLayout";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — FINCASER SRI" },
      { name: "description", content: "Talk to a FINCASER SRI distributor. Office in Mugappair East, Chennai. Call +91 98840 01097." },
      { property: "og:title", content: "Contact — FINCASER SRI" },
      { property: "og:description", content: "Reach out for a personalized financial conversation." },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(1, "Name required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  phone: z.string().trim().max(20).optional().or(z.literal("")),
  message: z.string().trim().min(1, "Message required").max(1000),
});

function ContactPage() {
  const [status, setStatus] = useState<null | "ok" | "err">(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate(e: React.FormEvent<HTMLFormElement>) {
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const result = schema.safeParse(data);
    if (!result.success) {
      const errs: Record<string, string> = {};
      result.error.issues.forEach((i) => { errs[i.path[0] as string] = i.message; });
      setErrors(errs);
      setStatus("err");
      return null;
    }
    setErrors({});
    return result.data;
  }

  function sendEmail(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = validate(e);
    if (!data) return;
    const subject = `New enquiry from ${data.name}`;
    const body = `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || "-"}\n\n${data.message}`;
    window.location.href = `mailto:FINCASERSRI@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("ok");
  }




  return (
    <SiteLayout>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about your money."
        subtitle="Share a few details and we'll reach out for a calm, no-pressure conversation."
      />
      <section className="section">
        <div className="container-x grid gap-10 md:grid-cols-5">
          <div className="md:col-span-3 card-soft p-7">
            <form onSubmit={sendEmail} className="space-y-5">
              <Field label="Name" name="name" error={errors.name} />
              <Field label="Email" name="email" type="email" error={errors.email} />
              <Field label="Phone (optional)" name="phone" error={errors.phone} />
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Message</label>
                <textarea
                  name="message"
                  rows={5}
                  maxLength={1000}
                  className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
                {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
              </div>
              <div className="flex flex-wrap gap-3">
                <button type="submit" className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 transition">
                  Send via Email
                </button>
              </div>
              {status === "ok" && (
                <p className="text-sm text-primary">Thanks — we'll be in touch shortly.</p>
              )}
            </form>
          </div>
          <aside className="md:col-span-2 space-y-4">
            <div className="card-soft p-6">
              <h3 className="text-lg font-bold text-foreground">FINCASER SRI Private Limited</h3>
              <ul className="mt-4 space-y-3 text-sm text-foreground font-bold">
                <li className="flex gap-3"><MapPin className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                  2nd Floor, 191/2B2, Velammal School Road, Spartan Nagar, Mugappair East, Chennai – 600037
                </li>
                <li className="flex gap-3"><Phone className="h-4 w-4 mt-0.5 text-primary shrink-0" /> 044-35982867</li>
                <li className="flex gap-3"><Phone className="h-4 w-4 mt-0.5 text-primary shrink-0" /> +91 98840 01097</li>
                <li className="flex gap-3"><Mail className="h-4 w-4 mt-0.5 text-primary shrink-0" /> FINCASERSRI@gmail.com</li>
              </ul>
            </div>
            <a
              href="https://wa.me/919884001097"
              target="_blank"
              rel="noreferrer"
              className="card-soft p-6 flex items-center gap-4 hover:border-primary/40"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold text-foreground">Chat on WhatsApp</p>
                <p className="text-sm text-muted-foreground">Quick answers, real human.</p>
              </div>
            </a>
          </aside>
        </div>
      </section>
    </SiteLayout>
  );
}

function Field({ label, name, type = "text", error }: { label: string; name: string; type?: string; error?: string }) {
  return (
    <div>
      <label className="block text-sm font-medium text-foreground mb-1.5">{label}</label>
      <input
        name={name}
        type={type}
        maxLength={255}
        className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
      />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}
