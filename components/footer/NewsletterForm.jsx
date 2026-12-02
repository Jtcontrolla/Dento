"use client";

import { useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { isEmail, submitForm } from "@/lib/checkout";

export default function NewsletterForm({ tone = "light" }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | done | error
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    if (!isEmail(email)) {
      setError("Please enter a valid email address.");
      setStatus("error");
      return;
    }
    setStatus("loading");
    setError("");
    await submitForm("newsletter", { email });
    setStatus("done");
  }

  if (status === "done") {
    return (
      <p className="flex items-center gap-3 text-sm" role="status">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-sky text-navy-deep"><Check size={14} /></span>
        Thank you — you’re on the list. (Demo: no email was sent.)
      </p>
    );
  }

  const light = tone === "light";
  return (
    <form onSubmit={onSubmit} noValidate className="w-full">
      <label htmlFor={`nl-${tone}`} className="sr-only">Email address</label>
      <div
        className={`flex items-center gap-2 rounded-full border p-1.5 pl-5 transition-colors focus-within:border-sky ${
          light ? "border-frost/25 bg-frost/5" : "border-line bg-frost"
        }`}
      >
        <input
          id={`nl-${tone}`}
          type="email"
          inputMode="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") setStatus("idle");
          }}
          aria-invalid={status === "error"}
          aria-describedby={status === "error" ? `nl-err-${tone}` : undefined}
          placeholder="Your email address"
          className={`min-w-0 flex-1 bg-transparent text-sm outline-none ${light ? "placeholder:text-frost/45" : "placeholder:text-ink/40"}`}
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className={`btn !px-4 !py-2.5 ${light ? "btn-light" : "btn-primary"}`}
          aria-label="Subscribe"
        >
          {status === "loading" ? <Loader2 size={16} className="animate-spin" /> : <ArrowRight size={16} />}
        </button>
      </div>
      {status === "error" && (
        <p id={`nl-err-${tone}`} className="mt-2 pl-5 text-xs text-[#e7a48f]">{error}</p>
      )}
    </form>
  );
}
