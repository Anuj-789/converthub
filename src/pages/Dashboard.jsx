import { useState } from "react";
import { Link } from "react-router-dom";
import { groups, modules } from "../data/modules.js";
import { cardCls } from "../utils/format.js";
import { LOGO_GIF } from "../data/config.js";

function Card({ m }) {
  return (
    <Link
      to={m.path}
      className="rounded-2xl border border-plum-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-plum-300 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-plum-500"
    >
      <div className="text-2xl">{m.icon}</div>
      <h3 className="mt-2 font-semibold text-ink">{m.title}</h3>
      <p className="text-sm text-muted">{m.desc}</p>
    </Link>
  );
}

function HeroLogo() {
  const [failed, setFailed] = useState(false);
  return (
    <div className="relative flex h-44 w-44 items-center justify-center sm:h-56 sm:w-56">
      <span className="absolute inset-0 rounded-full bg-white/10 ring-1 ring-white/20" />
      <span className="absolute inset-3 rounded-full bg-white/10 ring-1 ring-white/20" />
      {failed ? (
        <svg viewBox="0 0 48 48" className="relative h-32 w-32 animate-bounce sm:h-40 sm:w-40" role="img" aria-label="ConvertHub logo">
          <circle cx="24" cy="24" r="24" fill="#fff" />
          <g fill="none" stroke="#5D1C6A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 20a11 11 0 0 1 19-4" /><path d="M34 11v6h-6" />
            <path d="M34 28a11 11 0 0 1-19 4" /><path d="M14 37v-6h6" />
          </g>
          <circle cx="24" cy="24" r="3" fill="#F2B134" />
        </svg>
      ) : (
        <img
          src={LOGO_GIF}
          alt="ConvertHub logo"
          onError={() => setFailed(true)}
          className="relative h-32 w-32 animate-bounce rounded-full border-4 border-white bg-white object-cover shadow-xl sm:h-40 sm:w-40"
          style={{ animationDuration: "3s" }}
        />
      )}
    </div>
  );
}

export default function Dashboard() {
  let recent = [];
  try {
    recent = JSON.parse(localStorage.getItem("ch_recent") || "[]")
      .map((p) => modules.find((m) => m.path === p))
      .filter(Boolean);
  } catch {}

  return (
    <div className="space-y-8">
      <section className="flex flex-col items-center gap-6 overflow-hidden rounded-3xl bg-gradient-to-br from-plum-600 to-plum-700 p-6 text-white sm:flex-row sm:justify-between sm:p-10">
        <div className="max-w-md text-center sm:text-left">
          <p className="mb-2 inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
            {modules.length} tools · free · no sign-up
          </p>
          <h1 className="text-3xl font-bold sm:text-4xl">Welcome to ConvertHub</h1>
          <p className="mt-3 text-plum-100">
            All your converters, calculators and live weather in one fast, simple place.
          </p>
          <Link to="/currency" className="mt-5 inline-block rounded-lg bg-gold-400 px-5 py-3 font-semibold text-ink hover:bg-gold-500">
            Convert currency →
          </Link>
        </div>
        <HeroLogo />
      </section>

      {recent.length > 0 && (
        <section>
          <h2 className="mb-3 text-lg font-semibold">Recently used</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {recent.map((m) => <Card key={m.path} m={m} />)}
          </div>
        </section>
      )}

      {groups.map((g) => (
        <section key={g.name}>
          <h2 className="mb-3 text-lg font-semibold">{g.name}</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {g.items.map((m) => <Card key={m.path} m={m} />)}
          </div>
        </section>
      ))}

      <section className={cardCls}>
        <h2 className="font-semibold">We would love your feedback</h2>
        <p className="text-sm text-muted">
          Need a new converter or found a bug?{" "}
          <Link to="/about" className="font-medium text-plum-600 underline">Tell us here</Link>.
        </p>
      </section>
    </div>
  );
}