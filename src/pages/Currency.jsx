import { useEffect, useState } from "react";
import PageHeader from "../components/PageHeader.jsx";
import Loader from "../components/Loader.jsx";
import ErrorBox from "../components/ErrorBox.jsx";
import { inputCls, cardCls, btnCls, formatNum } from "../utils/format.js";
import { toInputDate } from "../utils/dates.js";

const API = "https://api.frankfurter.dev/v1";

function useRates(base) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    setLoading(true);
    const key = "ch_rates_" + base;
    fetch(`${API}/latest?base=${base}`)
      .then((r) => {
        if (!r.ok) throw new Error("Could not load rates.");
        return r.json();
      })
      .then((d) => {
        if (!alive) return;
        setData(d);
        setError("");
        try { localStorage.setItem(key, JSON.stringify(d)); } catch {}
      })
      .catch(() => {
        if (!alive) return;
        try {
          const cached = JSON.parse(localStorage.getItem(key));
          if (cached) {
            setData(cached);
            setError("You are offline - showing the last saved rates.");
            return;
          }
        } catch {}
        setError("Could not load rates. Check your internet and try again.");
      })
      .finally(() => alive && setLoading(false));
    return () => { alive = false; };
  }, [base]);

  return { data, loading, error };
}

function useHistory(from, to) {
  const [points, setPoints] = useState([]);
  useEffect(() => {
    if (from === to) { setPoints([]); return; }
    let alive = true;
    const end = new Date();
    const start = new Date();
    start.setDate(end.getDate() - 30);
    fetch(`${API}/${toInputDate(start)}..${toInputDate(end)}?base=${from}&symbols=${to}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        if (!alive) return;
        setPoints(Object.entries(d.rates).map(([date, v]) => ({ date, value: v[to] })));
      })
      .catch(() => alive && setPoints([]));
    return () => { alive = false; };
  }, [from, to]);
  return points;
}

function Chart({ points }) {
  if (points.length < 2) return null;
  const w = 600, h = 160, pad = 10;
  const vals = points.map((p) => p.value);
  const min = Math.min(...vals), max = Math.max(...vals);
  const span = max - min || 1;
  const xy = points.map((p, i) => [
    pad + (i * (w - 2 * pad)) / (points.length - 1),
    h - pad - ((p.value - min) / span) * (h - 2 * pad),
  ]);
  const d = xy.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  const change = ((vals[vals.length - 1] - vals[0]) / vals[0]) * 100;
  return (
    <div className={cardCls}>
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-semibold">Last 30 days</h2>
        <span className={`text-sm font-medium ${change >= 0 ? "text-green-600" : "text-red-600"}`}>
          {change >= 0 ? "▲" : "▼"} {Math.abs(change).toFixed(2)}%
        </span>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full" role="img" aria-label="Rate history chart">
        <path d={d} fill="none" stroke="#7c3aed" strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
      <div className="mt-1 flex justify-between text-xs text-muted">
        <span>Low: {formatNum(min)}</span>
        <span>High: {formatNum(max)}</span>
      </div>
    </div>
  );
}

export default function Currency() {
  const [amount, setAmount] = useState("1");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const { data, loading, error } = useRates(from);
  const points = useHistory(from, to);

  const list = data ? [data.base, ...Object.keys(data.rates)].sort() : [from, to];
  const num = amount.trim() === "" ? NaN : Number(amount);
  const rate = data ? (from === to ? 1 : data.rates[to]) : undefined;
  const result = Number.isFinite(num) && rate ? num * rate : NaN;
  const quick = ["INR", "USD", "EUR", "GBP", "JPY"].filter((c) => c !== from);

  return (
    <>
      <PageHeader icon="💱" title="Currency Converter" subtitle="Daily reference rates from Frankfurter (not live forex tick rates)." />
      <div className="space-y-5">
        <div className={cardCls}>
          <label htmlFor="amt" className="mb-1 block text-sm font-medium text-muted">Amount</label>
          <input id="amt" type="number" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} className={inputCls} />
          <div className="mt-4 grid items-end gap-3 sm:grid-cols-[1fr_auto_1fr]">
            <div>
              <label htmlFor="from" className="mb-1 block text-sm font-medium text-muted">From</label>
              <select id="from" value={from} onChange={(e) => setFrom(e.target.value)} className={inputCls}>
                {list.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <button onClick={() => { setFrom(to); setTo(from); }} aria-label="Swap currencies" className="h-11 rounded-lg border border-plum-200 px-4 text-lg hover:bg-plum-50">⇄</button>
            <div>
              <label htmlFor="to" className="mb-1 block text-sm font-medium text-muted">To</label>
              <select id="to" value={to} onChange={(e) => setTo(e.target.value)} className={inputCls}>
                {list.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            {loading && <Loader text="Loading rates..." />}
            <ErrorBox message={error} />
            {!loading && Number.isFinite(result) && (
              <div className="rounded-xl bg-plum-50 p-4" aria-live="polite">
                <p className="text-sm text-muted">{formatNum(num)} {from} =</p>
                <p className="break-all text-3xl font-bold text-plum-700">
                  {new Intl.NumberFormat("en-IN", { maximumFractionDigits: 4 }).format(result)} {to}
                </p>
                <p className="mt-1 text-xs text-muted">1 {from} = {formatNum(rate)} {to} · Last updated: {data?.date}</p>
              </div>
            )}
          </div>
        </div>

        {data && Number.isFinite(num) && (
          <div className={cardCls}>
            <h2 className="mb-3 font-semibold">{formatNum(num)} {from} in popular currencies</h2>
            <div className="grid gap-2 sm:grid-cols-2">
              {quick.filter((c) => data.rates[c]).map((c) => (
                <button key={c} onClick={() => setTo(c)} className="flex justify-between rounded-lg bg-plum-50 px-3 py-2 text-sm hover:bg-plum-50">
                  <span className="text-muted">{c}</span>
                  <span className="font-medium">{formatNum(num * data.rates[c])}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <Chart points={points} />
      </div>
    </>
  );
}
