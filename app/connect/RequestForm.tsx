"use client";

import { useState, type FormEvent, type ReactNode } from "react";

type Props = {
  subject: "New Intake" | "New Call Request";
  children: ReactNode;
};

export default function RequestForm({ subject, children }: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const call = subject === "New Call Request";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const data = new FormData(event.currentTarget);
    const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim();
    if (!key) {
      setStatus("error");
      return;
    }
    data.set("access_key", key);
    data.set("subject", subject);
    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      const result = await response.json();
      setStatus(response.ok && result.success === true ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      {status !== "sent" && (
        <form className="connect-form card" method="post" onSubmit={submit}>
          <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" />
          <div className="request-pair">
            <label>Name<input name="name" autoComplete="name" required /></label>
            <label>Email<input name="email" type="email" autoComplete="email" required /></label>
          </div>
          {children}
          <button type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : call ? "Request a call" : "Submit intake"}
          </button>
          {call && <p>I&apos;ll email you within 1 business day to confirm a time.</p>}
          {status === "error" && (
            <p role="alert">Something went wrong. Please try again or email{" "}
              <a href="mailto:cybergradchronicles@gmail.com">cybergradchronicles@gmail.com</a>.
            </p>
          )}
        </form>
      )}
      <div role="status" aria-live="polite">
        {status === "sent" && (
          <p className="card request-success">
            {call ? "Thank you! I'll email you within 1 business day to confirm a time."
              : "Thank you! Your intake is in. I'll email you if I need anything else."}
          </p>
        )}
      </div>
    </>
  );
}
