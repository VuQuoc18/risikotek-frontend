"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_EMAIL } from "@/lib/site-links";

export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "select" | "textarea";
  options?: string[];
  required?: boolean;
  full?: boolean;
  autoComplete?: string;
};

/**
 * Static-site form: on submit it opens the visitor's email app with the
 * message pre-filled and addressed to RisikoTek. Nothing is sent from the page.
 */
export function MailForm({
  id,
  subject,
  fields,
  submitLabel,
  note,
}: {
  id: string;
  subject: string;
  fields: Field[];
  submitLabel: string;
  note: string;
}) {
  const [opened, setOpened] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = fields
      .map((f) => `${f.label}: ${String(data.get(f.name) ?? "").trim() || "-"}`)
      .join("\n\n");
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <form className="form" onSubmit={onSubmit} noValidate={false}>
      {fields.map((f) => {
        const fid = `${id}-${f.name}`;
        const common = { id: fid, name: f.name, required: f.required, autoComplete: f.autoComplete };
        return (
          <div key={f.name} className={`field${f.full || f.type === "textarea" ? " full" : ""}`}>
            <label htmlFor={fid}>
              {f.label}
              {f.required ? " *" : ""}
            </label>
            {f.type === "textarea" ? (
              <textarea {...common} />
            ) : f.type === "select" ? (
              <select {...common} defaultValue="">
                <option value="" disabled>
                  Select…
                </option>
                {f.options?.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : (
              <input {...common} type={f.type ?? "text"} />
            )}
          </div>
        );
      })}
      <p className="form-note">{note}</p>
      <div>
        <button type="submit" className="btn btn-primary">
          {submitLabel}
        </button>
      </div>
      {opened && (
        <p className="form-status" role="status">
          Your email app should now open with this message addressed to {CONTACT_EMAIL}. Press send there to deliver
          it. If nothing opened, email {CONTACT_EMAIL} directly.
        </p>
      )}
    </form>
  );
}
