"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, CheckCircle2, Copy, Loader2, Mail, MessageCircle, Send } from "lucide-react";
import { company, services } from "@/lib/site";
import { ease } from "@/components/motion";

/*
  Where submissions go (set at build time, see README):
  - NEXT_PUBLIC_WEB3FORMS_KEY set  → Web3Forms (works on any host). Emails go to the address the key was created with.
  - not set                         → Netlify Forms (form "enquiry", declared in /public/__forms.html). Works only on Netlify;
                                      add an email notification in Netlify to forward submissions.
*/
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

type Fields = { name: string; company: string; email: string; phone: string; service: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;
type State = "idle" | "sending" | "sent" | "error";
const empty: Fields = { name: "", company: "", email: "", phone: "", service: "", message: "" };

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (f.phone.trim() && !/^\+?[\d\s()-]{8,17}$/.test(f.phone.trim())) e.phone = "Please enter a valid phone number, or leave it blank.";
  if (f.message.trim().length < 10) e.message = "Please tell us a little about the project (at least 10 characters).";
  return e;
}

async function send(f: Fields, honeypot: string) {
  if (WEB3FORMS_KEY) {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: WEB3FORMS_KEY, subject: `Website enquiry from ${f.name}${f.company ? ` (${f.company})` : ""}`, from_name: "AMS website", botcheck: honeypot, ...f }),
    });
    const j = await res.json().catch(() => ({}));
    if (!res.ok || j.success === false) throw new Error(j.message || String(res.status));
    return;
  }
  const res = await fetch("/__forms.html", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ "form-name": "enquiry", "bot-field": honeypot, ...f }).toString(),
  });
  // A redirect means the host served the page instead of accepting the form (e.g. forms not enabled): treat as failure.
  if (!res.ok || res.redirected) throw new Error(String(res.status));
}

/** The enquiry written out as plain text, for the email and WhatsApp fallbacks. */
function asText(f: Fields) {
  const head = [
    `Name: ${f.name}`,
    f.company && `Company: ${f.company}`,
    `Email: ${f.email}`,
    f.phone && `Phone: ${f.phone}`,
    f.service && `Service: ${f.service}`,
  ].filter(Boolean);
  return `${head.join("\n")}\n\n${f.message}`;
}
const mailtoFor = (f: Fields) =>
  `mailto:${company.email}?subject=${encodeURIComponent(`Website enquiry from ${f.name || "a visitor"}`)}&body=${encodeURIComponent(asText(f))}`;
const whatsappFor = (f: Fields) => `https://wa.me/919820232429?text=${encodeURIComponent(`Hi, I'd like to discuss a project.\n\n${asText(f)}`)}`;

export default function ContactForm() {
  const [f, setF] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [state, setState] = useState<State>("idle");
  const [msg, setMsg] = useState("");
  const [copied, setCopied] = useState(false);
  const startedAt = useRef(0);
  const sending = useRef(false);
  const honeypot = useRef<HTMLInputElement>(null);
  useEffect(() => { startedAt.current = Date.now(); }, []);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const next = { ...f, [k]: e.target.value };
    setF(next);
    if (touched[k]) setErrors(validate(next));
  };
  const blur = (k: keyof Fields) => () => { setTouched((t) => ({ ...t, [k]: true })); setErrors(validate(f)); };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return; // ignore double clicks / repeated Enter
    const errs = validate(f);
    setErrors(errs);
    setTouched({ name: true, email: true, phone: true, message: true });
    if (Object.keys(errs).length) {
      document.getElementById(`f-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    // Spam checks: hidden field filled, or submitted faster than a person could type → drop quietly.
    const bot = honeypot.current?.value ?? "";
    if (bot || Date.now() - startedAt.current < 2500) { setState("sent"); return; }
    // Duplicate check: the same enquiry already sent in this browser session.
    const sig = JSON.stringify(f);
    try {
      if (sessionStorage.getItem("ams-last-enquiry") === sig) { setMsg("We've already received this enquiry. We'll be in touch shortly."); setState("sent"); return; }
    } catch {}

    sending.current = true;
    setState("sending");
    try {
      await send(f, bot);
      try { sessionStorage.setItem("ams-last-enquiry", sig); } catch {}
      setMsg("");
      setF(empty);
      setTouched({});
      setState("sent");
    } catch {
      setMsg("Sorry, our form couldn't send this right now. Your details are still here: send them by email or WhatsApp in one tap instead, or call " + company.phone + ".");
      setState("error");
    } finally {
      sending.current = false;
    }
  }

  const field = (k: keyof Fields) =>
    `peer mt-2 block w-full rounded-2xl border bg-night px-4 py-3.5 text-base font-normal text-ink placeholder:text-mute/50 transition-[border-color,box-shadow] duration-300 focus:outline-none focus:ring-4 ${errors[k] && touched[k] ? "border-red-400/70 focus:ring-red-400/15" : "border-line hover:border-mute/50 focus:border-sun focus:ring-sun/15"}`;
  const err = (k: keyof Fields) =>
    errors[k] && touched[k] ? <p id={`e-${k}`} className="mt-1.5 text-[13px] text-red-300">{errors[k]}</p> : null;
  const a11y = (k: keyof Fields) => ({ "aria-invalid": !!(errors[k] && touched[k]), "aria-describedby": errors[k] && touched[k] ? `e-${k}` : undefined });

  return (
    <div className="relative rounded-[24px] border border-white/10 bg-panel/80 p-5 shadow-2xl shadow-black/40 backdrop-blur sm:rounded-[28px] sm:p-9">
      <AnimatePresence mode="wait" initial={false}>
        {state === "sent" ? (
          <motion.div key="sent" role="status" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease }} className="flex min-h-[420px] flex-col items-start justify-center">
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }} className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-sun text-night"><CheckCircle2 size={32} /></motion.span>
            <h2 className="mt-6 text-[28px] font-bold">Thank you. We've received your enquiry.</h2>
            <p className="mt-3 text-[17px] text-mute">{msg || `We'll get back to you shortly. For anything urgent, call ${company.phone}.`}</p>
            <button type="button" onClick={() => { setState("idle"); setMsg(""); startedAt.current = Date.now(); }} className="mt-8 font-semibold text-sun hover:underline">Send another enquiry</button>
          </motion.div>
        ) : (
          <motion.form key="form" name="enquiry" onSubmit={onSubmit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <h2 className="text-[26px] font-bold">Send us an enquiry</h2>
            {/* Honeypot: hidden from people, tempting to bots */}
            <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
              <label>Leave this empty<input ref={honeypot} type="text" name="bot-field" tabIndex={-1} autoComplete="off" /></label>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="f-name" className="text-sm font-semibold">Name <span className="text-sun">*</span></label>
                <input id="f-name" name="name" value={f.name} onChange={set("name")} onBlur={blur("name")} autoComplete="name" required className={field("name")} {...a11y("name")} />
                {err("name")}
              </div>
              <div>
                <label htmlFor="f-company" className="text-sm font-semibold">Company</label>
                <input id="f-company" name="company" value={f.company} onChange={set("company")} autoComplete="organization" className={field("company")} />
              </div>
              <div>
                <label htmlFor="f-email" className="text-sm font-semibold">Email <span className="text-sun">*</span></label>
                <input id="f-email" name="email" type="email" inputMode="email" value={f.email} onChange={set("email")} onBlur={blur("email")} autoComplete="email" required className={field("email")} {...a11y("email")} />
                {err("email")}
              </div>
              <div>
                <label htmlFor="f-phone" className="text-sm font-semibold">Phone</label>
                <input id="f-phone" name="phone" type="tel" inputMode="tel" value={f.phone} onChange={set("phone")} onBlur={blur("phone")} autoComplete="tel" placeholder="+91" className={field("phone")} {...a11y("phone")} />
                {err("phone")}
              </div>
            </div>
            <div className="mt-5">
              <label htmlFor="f-service" className="text-sm font-semibold">What do you need?</label>
              <select id="f-service" name="service" value={f.service} onChange={set("service")} className={field("service")}>
                <option value="">Select a service</option>
                {services.map((s) => <option key={s.id}>{s.title}</option>)}
                <option>Something else</option>
              </select>
            </div>
            <div className="mt-5">
              <label htmlFor="f-message" className="text-sm font-semibold">Tell us about the project <span className="text-sun">*</span></label>
              <textarea id="f-message" name="message" rows={4} value={f.message} onChange={set("message")} onBlur={blur("message")} placeholder="Locations, number of outlets, timelines…" required className={field("message")} {...a11y("message")} />
              {err("message")}
            </div>

            <AnimatePresence>
              {state === "error" && (
                <motion.div role="alert" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mt-5 overflow-hidden rounded-2xl border border-red-400/40 bg-red-500/10 px-4 py-4 text-sm text-red-100">
                  <p className="flex gap-2.5"><AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />{msg}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <a href={mailtoFor(f)} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 font-semibold text-navy transition hover:bg-soft"><Mail size={16} aria-hidden="true" />Email this enquiry</a>
                    <a href={whatsappFor(f)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-2.5 font-semibold text-white transition hover:border-white"><MessageCircle size={16} aria-hidden="true" />Send on WhatsApp</a>
                    <button type="button" onClick={async () => { try { await navigator.clipboard.writeText(`${company.email}\n\n${asText(f)}`); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch {} }} className="inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-2.5 font-semibold text-white transition hover:border-white"><Copy size={16} aria-hidden="true" />{copied ? "Copied" : "Copy details"}</button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button type="submit" disabled={state === "sending"} className="group relative mt-7 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-violet to-[#9a68ee] px-8 py-4 font-semibold text-white shadow-[0_12px_28px_-12px_rgba(118,88,232,.9)] transition disabled:cursor-wait disabled:opacity-70 sm:w-auto">
              <span className="absolute inset-0 -translate-x-[101%] bg-indigo transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-0 group-disabled:hidden" aria-hidden="true" />
              {state === "sending" ? <><Loader2 size={18} className="relative animate-spin" /> <span className="relative">Sending…</span></> : <><span className="relative">Send enquiry</span><Send size={17} className="relative transition-transform group-hover:translate-x-0.5" /></>}
            </button>
            <p className="mt-4 text-xs text-mute"><span className="text-sun">*</span> Required. We only use your details to reply to this enquiry.</p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
