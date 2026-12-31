import { useState } from "react";
import PageHeader from "../components/PageHeader.jsx";
import { inputCls, cardCls } from "../utils/format.js";
import { parseDate, diffYMD, daysBetween, toInputDate } from "../utils/dates.js";

export default function DateDiff() {
  const today = toInputDate(new Date());
  const [a, setA] = useState(today);
  const [b, setB] = useState(today);

  const ok = a && b;
  let out = null;
  if (ok) {
    const da = parseDate(a), db = parseDate(b);
    const { y, m, d } = diffYMD(da, db);
    const days = Math.abs(daysBetween(da, db));
    out = { y, m, d, days, weeks: Math.floor(days / 7), rem: days % 7 };
  }

  return (
    <>
      <PageHeader icon="📅" title="Date Difference" subtitle="Find the gap between two dates." />
      <div className={cardCls}>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="a" className="mb-1 block text-sm font-medium text-muted">Start date</label>
            <input id="a" type="date" value={a} onChange={(e) => setA(e.target.value)} className={inputCls} />
          </div>
          <div>
            <label htmlFor="b" className="mb-1 block text-sm font-medium text-muted">End date</label>
            <input id="b" type="date" value={b} onChange={(e) => setB(e.target.value)} className={inputCls} />
          </div>
        </div>
        {out ? (
          <div className="mt-5 rounded-xl bg-plum-50 p-4" aria-live="polite">
            <p className="text-2xl font-bold text-plum-700">{out.y} years, {out.m} months, {out.d} days</p>
            <p className="mt-1 text-muted">Total {out.days.toLocaleString("en-IN")} days ({out.weeks} weeks {out.rem} days)</p>
          </div>
        ) : (
          <p className="mt-5 text-muted">Select both dates.</p>
        )}
      </div>
    </>
  );
}
