import { useState } from "react";
import PageHeader from "../components/PageHeader.jsx";
import { inputCls, cardCls } from "../utils/format.js";
import { diffYMD, daysBetween } from "../utils/dates.js";

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

export default function Age() {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");

  const years = [];
  for (let y = today.getFullYear(); y >= 1900; y--) years.push(y);

  let out = null;
  let error = "";

  if (day && month && year) {
    const d = Number(day), m = Number(month), y = Number(year);
    const b = new Date(y, m - 1, d);
    if (b.getFullYear() !== y || b.getMonth() !== m - 1 || b.getDate() !== d) {
      error = "This date does not exist (for example 31 February).";
    } else if (b > today) {
      error = "Date of birth must be before today.";
    } else {
      const { y: ay, m: am, d: ad } = diffYMD(b, today);
      let next = new Date(today.getFullYear(), m - 1, d);
      if (next < today) next = new Date(today.getFullYear() + 1, m - 1, d);
      out = {
        y: ay, m: am, d: ad,
        days: daysBetween(b, today),
        toNext: daysBetween(today, next),
        weekday: next.toLocaleDateString("en-IN", { weekday: "long" }),
      };
    }
  }

  return (
    <>
      <PageHeader icon="🎂" title="Age Calculator" subtitle="Find your exact age and days left for your next birthday." />
      <div className={cardCls}>
        <p className="mb-2 text-sm font-medium text-muted">Date of birth</p>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label htmlFor="day" className="mb-1 block text-xs text-muted">Date</label>
            <select id="day" value={day} onChange={(e) => setDay(e.target.value)} className={inputCls}>
              <option value="">Date</option>
              {Array.from({ length: 31 }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="month" className="mb-1 block text-xs text-muted">Month</label>
            <select id="month" value={month} onChange={(e) => setMonth(e.target.value)} className={inputCls}>
              <option value="">Month</option>
              {MONTHS.map((n, i) => <option key={n} value={i + 1}>{i + 1} - {n}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="year" className="mb-1 block text-xs text-muted">Year</label>
            <select id="year" value={year} onChange={(e) => setYear(e.target.value)} className={inputCls}>
              <option value="">Year</option>
              {years.map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
        </div>

        {error && <p role="alert" className="mt-4 text-red-600">{error}</p>}

        {out && (
          <div className="mt-5 space-y-3" aria-live="polite">
            <div className="rounded-xl bg-plum-50 p-4">
              <p className="text-2xl font-bold text-plum-600">{out.y} years, {out.m} months, {out.d} days</p>
              <p className="mt-1 text-muted">That is {out.days.toLocaleString("en-IN")} days so far.</p>
            </div>
            <div className="rounded-xl bg-plum-50 p-4 text-ink">
              {out.toNext === 0
                ? "🎉 Today is your birthday!"
                : `Your next birthday is in ${out.toNext} days (${out.weekday}).`}
            </div>
          </div>
        )}
        {!day && !month && !year && <p className="mt-5 text-muted">Select your date, month and year.</p>}
      </div>
    </>
  );
}
