"use client";

import { useState, type FormEvent, type ReactNode } from "react";

type Props = {
  formType: "contact" | "intake";
  className: string;
  buttonClassName: string;
  submitLabel: string;
  children: ReactNode;
};

export default function SubmissionForm({ formType, className, buttonClassName, submitLabel, children }: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const website = data.get("website");
    data.delete("website");
    // Preserve multiple selections from checkbox groups in one text field.
    const fields = Object.fromEntries(
      Array.from(new Set(data.keys()), key => [key, data.getAll(key).join(", ")])
    );

    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formType, fields, website }),
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true) {
        setError(result.error || "Please check your entries and try again.");
        setStatus("idle");
        return;
      }
      form.reset();
      setStatus("sent");
    } catch {
      setError("We couldn't send your form. Please check your connection and try again.");
      setStatus("idle");
    }
  }

  return (
    <form className={className} method="post" action="/api/forms" onSubmit={submit}
      onChange={() => { if (status === "sent") setStatus("idle"); }}>
      <label hidden style={{ display: "none" }}>
        Leave this blank
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </label>
      {children}
      <button type="submit" className={buttonClassName} disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : submitLabel}
      </button>
      {error && <p role="alert">{error}</p>}
      {status === "sent" && (
        <p role="status">
          {formType === "intake" ? "Thank you! Your intake form has been sent." : "Thank you! Your message has been sent."}
        </p>
      )}
    </form>
  );
}
