import { useState } from "react";
import { groups, modules } from "../data/modules.js";
import { inputCls, cardCls, btnCls } from "../utils/format.js";
import { ABOUT_GIF, DEV } from "../data/config.js";

const USES = [
  ["🎒", "Students", "Convert units for homework, check CGPA to percentage and calculate dates and age."],
  ["💼", "Professionals", "Compare currencies, check time zones before meetings and convert storage or energy units."],
  ["✈️", "Travellers", "Check exchange rates, local weather and the time back home."],
  ["🏠", "Everyday life", "Convert area, weight, temperature and speed without searching multiple websites."],
];

const WHY = [
  "One place for every converter - no more opening ten different websites.",
  "Fast, clean and works well on mobile and desktop.",
  "Live weather with a 7-day forecast and past weather data.",
  "Daily currency rates with a 30-day trend chart.",
  "Free to use with no sign-up.",
];

export default function AboutContact() {
  const [status, setStatus] = useState("idle");
  const key = import.meta.env.VITE_WEB3FORMS_KEY;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!key) { setStatus("nokey"); return; }
    setStatus("sending");
    const form = e.target;
    const fd = new FormData(form);
    fd.append("access_key", key);
    fd.append("subject", "ConvertHub: new " + fd.get("type"));
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: fd });
      const data = await res.json();
      if (data.success) { setStatus("success"); form.reset(); } else setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  const glass = "rounded-2xl bg-white/10 p-5 ring-1 ring-white/15";

  return (
    <div className="space-y-8">
      <section className="space-y-6 rounded-3xl bg-plum-600 p-6 text-white sm:p-10">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <img
            src={ABOUT_GIF}
            alt=""
            aria-hidden="true"
            onError={(e) => (e.currentTarget.style.display = "none")}
            className="h-24 w-24 shrink-0 rounded-2xl bg-white/90 object-contain p-2"
          />
          <div>
            <p className="text-sm font-medium text-plum-100">About the project</p>
            <h1 className="text-3xl font-bold sm:text-4xl">About ConvertHub</h1>
            <p className="mt-2 max-w-xl text-plum-100">
              ConvertHub is a simple, fast web app that puts everyday converters, calculators and live weather in one place.
            </p>
          </div>
        </div>

        <div className={glass}>
          <h2 className="mb-2 text-xl font-semibold">What is this project?</h2>
          <p className="text-plum-100">
            Instead of searching for a different website every time you need to convert something, ConvertHub gives you
            {" "}{modules.length} tools with one consistent, easy design. It is built with React and Tailwind CSS, and uses free
            public data for currency rates (Frankfurter) and weather (Open-Meteo).
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-semibold">How can you use it?</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {USES.map(([icon, title, text]) => (
              <div key={title} className={glass}>
                <p className="text-2xl">{icon}</p>
                <h3 className="mt-1 font-semibold">{title}</h3>
                <p className="text-sm text-plum-100">{text}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-semibold">What can you convert?</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {groups.map((g) => (
              <div key={g.name} className={glass}>
                <h3 className="mb-2 font-semibold text-gold-400">{g.name}</h3>
                <ul className="space-y-1 text-sm text-plum-100">
                  {g.items.map((i) => (
                    <li key={i.path}>{i.icon} <span className="font-medium text-white">{i.title}</span> - {i.desc}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={glass}>
          <h2 className="mb-2 text-xl font-semibold">Why ConvertHub?</h2>
          <ul className="list-inside list-disc space-y-1 text-plum-100">
            {WHY.map((w) => <li key={w}>{w}</li>)}
          </ul>
        </div>

        <div className="flex flex-col gap-4 rounded-2xl bg-white p-5 text-ink sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-muted">Developed by</p>
            <p className="text-xl font-bold text-plum-600">{DEV.name}</p>
            <p className="text-sm text-muted">By: {DEV.tag}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href={DEV.linkedin} target="_blank" rel="noopener noreferrer" className={btnCls}>LinkedIn</a>
            <a href={DEV.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-lg border border-plum-600 px-4 py-2.5 font-medium text-plum-600 hover:bg-plum-50">GitHub</a>
          </div>
        </div>
      </section>

      <section id="contact">
        <h2 className="mb-3 text-2xl font-bold text-plum-600">Contact & Feedback</h2>
        <form onSubmit={handleSubmit} className={`${cardCls} space-y-4`}>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-1 block text-sm font-medium text-muted">Name</label>
              <input id="name" name="name" required className={inputCls} />
            </div>
            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-medium text-muted">Email</label>
              <input id="email" name="email" type="email" required className={inputCls} />
            </div>
          </div>
          <div>
            <label htmlFor="type" className="mb-1 block text-sm font-medium text-muted">What is this about?</label>
            <select id="type" name="type" className={inputCls}>
              <option>Feedback</option>
              <option>Bug report</option>
              <option>Feature request</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label htmlFor="message" className="mb-1 block text-sm font-medium text-muted">Message</label>
            <textarea id="message" name="message" rows="5" required className={inputCls} />
          </div>
          <input type="checkbox" name="botcheck" className="hidden" tabIndex="-1" autoComplete="off" />
          <button type="submit" disabled={status === "sending"} className={btnCls}>
            {status === "sending" ? "Sending..." : "Send message"}
          </button>
          <div aria-live="polite">
            {status === "success" && <p className="text-green-700">✅ Thank you! Your message has been sent.</p>}
            {status === "error" && <p className="text-red-600">Something went wrong. Please try again in a while.</p>}
            {status === "nokey" && <p className="text-amber-700">The form is not set up yet: add VITE_WEB3FORMS_KEY in your .env file.</p>}
          </div>
        </form>
      </section>
    </div>
  );
}
