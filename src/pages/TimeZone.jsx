import { useEffect, useMemo, useState } from "react";
import PageHeader from "../components/PageHeader.jsx";
import ErrorBox from "../components/ErrorBox.jsx";
import { inputCls, cardCls } from "../utils/format.js";
import { zonedToUtc, nowInTzInput } from "../utils/dates.js";

const FALLBACK = ["Asia/Kolkata","Asia/Dubai","Asia/Singapore","Asia/Tokyo","Asia/Shanghai","Europe/London","Europe/Paris","Europe/Berlin","America/New_York","America/Chicago","America/Los_Angeles","Australia/Sydney","Pacific/Auckland","UTC"];
const CLOCKS = ["Asia/Kolkata", "America/New_York", "Europe/London", "Asia/Tokyo", "Australia/Sydney", "Asia/Dubai"];

export default function TimeZone() {
  const zones = useMemo(() => {
    try { return Intl.supportedValuesOf("timeZone"); } catch { return FALLBACK; }
  }, []);
  const [from, setFrom] = useState("Asia/Kolkata");
  const [to, setTo] = useState("America/New_York");
  const [dt, setDt] = useState(() => nowInTzInput("Asia/Kolkata"));
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  let result = "";
  let error = "";
  try {
    if (dt) {
      const utc = zonedToUtc(dt, from);
      result = utc.toLocaleString("en-IN", { timeZone: to, dateStyle: "full", timeStyle: "short" });
    }
  } catch {
    error = "Could not convert the time.";
  }

  return (
    <>
      <PageHeader icon="🌍" title="Time Zone Converter" subtitle="See one city's time in another city." />
      <div className="space-y-5">
        <div className={cardCls}>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="from" className="mb-1 block text-sm font-medium text-muted">From zone</label>
              <select id="from" value={from} onChange={(e) => setFrom(e.target.value)} className={inputCls}>
                {zones.map((z) => <option key={z}>{z}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="to" className="mb-1 block text-sm font-medium text-muted">To zone</label>
              <select id="to" value={to} onChange={(e) => setTo(e.target.value)} className={inputCls}>
                {zones.map((z) => <option key={z}>{z}</option>)}
              </select>
            </div>
          </div>
          <label htmlFor="dt" className="mb-1 mt-4 block text-sm font-medium text-muted">Date & time ({from})</label>
          <input id="dt" type="datetime-local" value={dt} onChange={(e) => setDt(e.target.value)} className={inputCls} />
          <button onClick={() => setDt(nowInTzInput(from))} className="mt-2 text-sm text-plum-600 underline">Use current time</button>

          <div className="mt-4">
            <ErrorBox message={error} />
            {result && (
              <div className="rounded-xl bg-plum-50 p-4" aria-live="polite">
                <p className="text-sm text-muted">In {to}</p>
                <p className="text-xl font-bold text-plum-700 sm:text-2xl">{result}</p>
              </div>
            )}
          </div>
        </div>

        <div className={cardCls}>
          <h2 className="mb-3 font-semibold">World clock</h2>
          <div className="grid gap-2 sm:grid-cols-2">
            {CLOCKS.map((z) => (
              <div key={z} className="flex items-center justify-between rounded-lg bg-plum-50 px-3 py-2">
                <span className="text-sm text-muted">{z.split("/")[1].replace("_", " ")}</span>
                <span className="font-mono font-medium">
                  {now.toLocaleTimeString("en-IN", { timeZone: z, hour: "2-digit", minute: "2-digit", second: "2-digit" })}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
