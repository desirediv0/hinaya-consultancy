"use client";

import { useId, useState } from "react";
import { ChevronDown, Mail, Send } from "lucide-react";
import { services, site } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

type Status = { kind: "idle" } | { kind: "error"; msg: string } | { kind: "sent"; via: "whatsapp" | "email" };

const field =
  "w-full rounded-md border border-line bg-white px-4 py-3 text-[0.95rem] text-body outline-none transition-colors placeholder:text-muted/70 focus:border-navy-600 focus:ring-3 focus:ring-navy-600/10";

/**
 * Enquiry form. There is no backend: on submit it opens WhatsApp (or the visitor's
 * email app) with the details filled in. `compact` renders the short hero version.
 */
export function ContactForm({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const id = useId();

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const via = submitter?.value === "email" ? "email" : "whatsapp";
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    const name = get("name");
    const phone = get("phone");
    if (!name || !/^[+\d][\d\s-]{8,15}$/.test(phone)) {
      setStatus({ kind: "error", msg: "Please enter your name and a valid mobile number." });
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

  const label = "mb-1.5 block text-sm font-medium text-navy-900";

  return (
    <form onSubmit={onSubmit} noValidate className={compact ? "space-y-3" : "space-y-4"}>
      <div className={compact ? "space-y-3" : "grid gap-4 sm:grid-cols-2"}>
        <div>
          <label htmlFor={`${id}-name`} className={compact ? "sr-only" : label}>
            Your name *
          </label>
          <input id={`${id}-name`} name="name" required autoComplete="name" placeholder="Your name *" className={field} />
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className={compact ? "sr-only" : label}>
            Mobile number *
          </label>
          <input
            id={`${id}-phone`}
            name="phone"
            required
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="Mobile number *"
            className={field}
          />
        </div>
      </div>

      {compact ? null : (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${id}-email`} className={label}>
              Email
            </label>
            <input
              id={`${id}-email`}
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              className={field}
            />
          </div>
          <div>
            <label htmlFor={`${id}-location`} className={label}>
              Project location
            </label>
            <input id={`${id}-location`} name="location" placeholder="District / industrial area" className={field} />
          </div>
        </div>
      )}

      <div>
        <label htmlFor={`${id}-service`} className={compact ? "sr-only" : label}>
          Service required
        </label>
        <span className="relative block">
          <select id={`${id}-service`} name="service" defaultValue="" className={`${field} appearance-none pr-11`}>
            <option value="">{compact ? "Service required (optional)" : "Not sure yet"}</option>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        </span>
      </div>

      <div>
        <label htmlFor={`${id}-message`} className={compact ? "sr-only" : label}>
          Project details
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          rows={compact ? 3 : 5}
          placeholder="Briefly describe your project and where it stands today"
          className={`${field} resize-y`}
        />
      </div>

      {status.kind === "error" ? (
        <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {status.msg}
        </p>
      ) : null}
      {status.kind === "sent" ? (
        <p role="status" className="rounded-md border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-900">
          {status.via === "whatsapp"
            ? "WhatsApp has opened with your details. Please press send there and our team will respond shortly."
            : "Your email app has opened with your details. Please press send there and our team will respond shortly."}
        </p>
      ) : null}

      {compact ? (
        <button type="submit" value="whatsapp" className="btn btn-gold w-full">
          <Send className="h-4 w-4" /> Request a Callback
        </button>
      ) : (
        <div className="flex flex-col gap-3 pt-1 sm:flex-row">
          <button type="submit" value="whatsapp" className="btn btn-gold flex-1">
            <WhatsAppIcon className="h-4 w-4" /> Send on WhatsApp
          </button>
          <button type="submit" value="email" className="btn btn-outline flex-1">
            <Mail className="h-4 w-4" /> Send by Email
          </button>
        </div>
      )}
      <p className="text-xs leading-relaxed text-muted">
        Your details are used only to respond to your enquiry and are never shared.
      </p>
    </form>
  );
}
