import { useState } from "react";
import { formatNum, inputCls, cardCls, btnCls } from "../utils/format.js";

export default function UnitConverter({ tabs }) {
  const [ti, setTi] = useState(0);
  const tab = tabs[ti];
  const [amount, setAmount] = useState("1");
  const [from, setFrom] = useState(tab.from);
  const [to, setTo] = useState(tab.to);
  const [copied, setCopied] = useState(false);

  const units = tab.units;
  const keys = Object.keys(units);
  const num = amount.trim() === "" ? NaN : Number(amount);
  const valid = Number.isFinite(num);
  const convert = (v, a, b) => units[b].fromBase(units[a].toBase(v));
  const result = valid ? convert(num, from, to) : NaN;

  function changeTab(i) {
    setTi(i);
    setFrom(tabs[i].from);
    setTo(tabs[i].to);
  }
  function swap() {
    setFrom(to);
    setTo(from);
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(String(result));
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  }

  return (
    <div className="space-y-5">
      {tabs.length > 1 && (
        <div className="flex gap-2" role="tablist">
          {tabs.map((t, i) => (
            <button
              key={t.label}
              role="tab"
              aria-selected={i === ti}
              onClick={() => changeTab(i)}
              className={`rounded-lg px-4 py-2.5 text-sm font-medium ${
                i === ti ? "bg-plum-600 text-white" : "border border-plum-200 bg-white text-ink"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      )}

      <div className={cardCls}>
        <label htmlFor="amt" className="mb-1 block text-sm font-medium text-muted">Amount</label>
        <input id="amt" type="number" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} className={inputCls} />

        <div className="mt-4 grid items-end gap-3 sm:grid-cols-[1fr_auto_1fr]">
          <div>
            <label htmlFor="from" className="mb-1 block text-sm font-medium text-muted">From</label>
            <select id="from" value={from} onChange={(e) => setFrom(e.target.value)} className={inputCls}>
              {keys.map((k) => <option key={k} value={k}>{units[k].label}</option>)}
            </select>
          </div>
          <button onClick={swap} aria-label="Swap units" className="h-11 rounded-lg border border-plum-200 px-4 text-lg hover:bg-plum-50">⇄</button>
          <div>
            <label htmlFor="to" className="mb-1 block text-sm font-medium text-muted">To</label>
            <select id="to" value={to} onChange={(e) => setTo(e.target.value)} className={inputCls}>
              {keys.map((k) => <option key={k} value={k}>{units[k].label}</option>)}
            </select>
          </div>
        </div>

        <div className="mt-5 rounded-xl bg-plum-50 p-4" aria-live="polite">
          {valid ? (
            <>
              <p className="text-sm text-muted">{formatNum(num)} {units[from].label} =</p>
              <p className="break-all text-3xl font-bold text-plum-700">
                {formatNum(result)} <span className="text-lg font-semibold">{units[to].label}</span>
              </p>
              <button onClick={copy} className={`${btnCls} mt-3`}>{copied ? "Copied ✓" : "Copy result"}</button>
            </>
          ) : (
            <p className="text-muted">Enter a valid number.</p>
          )}
        </div>
      </div>

      {valid && (
        <div className={cardCls}>
          <h2 className="mb-3 font-semibold">In all units</h2>
          <dl className="grid gap-2 sm:grid-cols-2">
            {keys.map((k) => (
              <div key={k} className="flex justify-between rounded-lg bg-plum-50 px-3 py-2 text-sm">
                <dt className="text-muted">{units[k].label}</dt>
                <dd className="font-medium">{formatNum(convert(num, from, k))}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </div>
  );
}
