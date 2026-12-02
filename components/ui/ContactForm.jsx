"use client";

import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { isEmail, submitForm } from "@/lib/checkout";

const TOPICS = ["General enquiry", "Order question", "Product information", "Wholesale & stockists", "Press"];

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = "Please tell us your name";
  if (!isEmail(v.email)) e.email = "Enter a valid email address";
  if (v.message.trim().length < 10) e.message = "Your message should be at least 10 characters";
  return e;
}

export default function ContactForm() {
  const [v, setV] = useState({ name: "", email: "", topic: TOPICS[0], message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const set = (k) => (e) => {
    const next = { ...v, [k]: e.target.value };
    setV(next);
    if (errors[k]) setErrors(validate(next));
  };

  async function onSubmit(e) {
    e.preventDefault();
    const errs = validate(v);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`c-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setStatus("loading");
    await submitForm("contact", v);
    setStatus("done");
  }

  if (status === "done") {
    return (
      <div role="status" className="flex flex-col items-start rounded-[28px] bg-mist p-10">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-navy text-frost"><Check size={24} /></span>
        <p className="display mt-6 text-4xl text-navy">Thank you, {v.name.split(" ")[0]}.</p>
        <p className="mt-3 text-sm text-ink/70">Your message has been captured in this demo. Connect a form service in <code className="rounded bg-frost px-1.5">lib/checkout.js</code> to receive it for real.</p>
        <button onClick={() => { setV({ name: "", email: "", topic: TOPICS[0], message: "" }); setStatus("idle"); }} className="btn btn-outline-dark mt-8">Send another message</button>
      </div>
    );
  }

  const field = (k, label, props = {}) => (
    <div>
      <label htmlFor={`c-${k}`} className="mb-2 block text-sm font-medium text-ink/80">{label}</label>
      {props.as === "textarea" ? (
        <textarea id={`c-${k}`} rows={6} value={v[k]} onChange={set(k)} aria-invalid={Boolean(errors[k])} aria-describedby={errors[k] ? `c-${k}-e` : undefined} className="field resize-none" placeholder={props.placeholder} />
      ) : (
        <input id={`c-${k}`} type={props.type ?? "text"} autoComplete={props.autoComplete} value={v[k]} onChange={set(k)} aria-invalid={Boolean(errors[k])} aria-describedby={errors[k] ? `c-${k}-e` : undefined} className="field" />
      )}
      {errors[k] && <p id={`c-${k}-e`} className="mt-1.5 text-xs text-[#a5432f]">{errors[k]}</p>}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {field("name", "Name", { autoComplete: "name" })}
        {field("email", "Email", { type: "email", autoComplete: "email" })}
      </div>
      <div>
        <label htmlFor="c-topic" className="mb-2 block text-sm font-medium text-ink/80">Topic</label>
        <select id="c-topic" value={v.topic} onChange={set("topic")} className="field">
          {TOPICS.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      {field("message", "Message", { as: "textarea", placeholder: "How can we help?" })}
      <button type="submit" disabled={status === "loading"} className="btn btn-primary">
        {status === "loading" ? <><Loader2 size={16} className="animate-spin" /> Sending…</> : "Send message"}
      </button>
    </form>
  );
}
