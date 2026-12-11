"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown, Mail } from "lucide-react";
import { services, site } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

type Status = { kind: "idle" } | { kind: "error"; msg: string } | { kind: "sent"; via: "whatsapp" | "email" };

const field =
  "w-full rounded-xl border border-line bg-paper px-4 py-3.5 text-[0.95rem] outline-none transition-colors placeholder:text-muted/70 focus:border-forest-3 focus:bg-white focus:ring-4 focus:ring-forest-3/10";

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const via = submitter?.value === "email" ? "email" : "whatsapp";
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    const name = get("name");
    const phone = get("phone");
    if (!name || !/^[+\d][\d\s-]{8,15}$/.test(phone)) {
      setStatus({ kind: "error", msg: "Please add your name and a valid phone number." });
      return;
    }

    const lines = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      get("email") && `Email: ${get("email")}`,
      `Service: ${get("service") || "Not sure yet"}`,
      get("location") && `Project location: ${get("location")}`,
      get("message") && `\n${get("message")}`,
    ].filter(Boolean);

    const body = `Hello Hinaya Consultancy,\n\n${lines.join("\n")}`;

    if (via === "whatsapp") {
      window.open(`${site.whatsappHref}?text=${encodeURIComponent(body)}`, "_blank", "noopener,noreferrer");
    } else {
      const subject = `Project enquiry from ${name}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
    setStatus({ kind: "sent", via });
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium">Your name *</span>
          <input name="name" required autoComplete="name" placeholder="Full name" className={field} />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium">Mobile number *</span>
          <input
            name="phone"
            required
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91"
            className={field}
          />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium">Email</span>
          <input name="email" type="email" autoComplete="email" placeholder="you@company.com" className={field} />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium">Project location</span>
          <input name="location" placeholder="District / industrial area" className={field} />
        </label>
      </div>
      <label className="block">
        <span className="mb-2 block text-sm font-medium">What do you need help with?</span>
        <span className="relative block">
          <select name="service" defaultValue="" className={`${field} appearance-none pr-11`}>
            <option value="">Not sure yet</option>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        </span>
      </label>
      <label className="block">
        <span className="mb-2 block text-sm font-medium">Tell us about your project</span>
        <textarea
          name="message"
          rows={4}
          placeholder="What are you planning, and where does it stand today?"
          className={`${field} resize-y`}
        />
      </label>

      {status.kind === "error" ? (
        <p role="alert" className="rounded-xl bg-saffron/15 px-4 py-3 text-sm text-ink">
          {status.msg}
        </p>
      ) : null}
      {status.kind === "sent" ? (
        <p role="status" className="rounded-xl bg-mint px-4 py-3 text-sm text-forest">
          {status.via === "whatsapp"
            ? "WhatsApp has opened with your details filled in. Press send there and we'll reply shortly."
            : "Your email app has opened with your details filled in. Press send there and we'll reply shortly."}
        </p>
      ) : null}

      <div className="flex flex-col gap-3 pt-2 sm:flex-row">
        <button type="submit" value="whatsapp" className="btn btn-dark flex-1 justify-between">
          <span className="flex items-center gap-2">
            <WhatsAppIcon className="h-4 w-4" /> Send on WhatsApp
          </span>
          <span className="btn-icon">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </button>
        <button type="submit" value="email" className="btn btn-outline justify-center gap-2">
          <Mail className="h-4 w-4" /> Send by email
        </button>
      </div>
      <p className="text-xs leading-relaxed text-muted">
        Your details are used only to respond to your enquiry. We don&apos;t share them with anyone.
      </p>
    </form>
  );
}
