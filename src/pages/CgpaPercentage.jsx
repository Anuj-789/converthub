import { useState } from "react";
import PageHeader from "../components/PageHeader.jsx";
import { inputCls, cardCls, btnCls } from "../utils/format.js";

const FORMULAS = {
  cbse: { label: "CBSE / UGC - GPA × 9.5", a: 0, b: 9.5 },
  x10: { label: "GPA × 10", a: 0, b: 10 },
  sub05: { label: "(GPA − 0.5) × 10", a: 0.5, b: 10 },
  sub075: { label: "(GPA − 0.75) × 10", a: 0.75, b: 10 },
  custom: { label: "Custom formula", a: 0, b: 10 },
};

export default function CgpaPercentage() {
  const [mode, setMode] = useState("c2p");
  const [fKey, setFKey] = useState("cbse");
  const [ca, setCa] = useState("0");
  const [cb, setCb] = useState("10");
  const [value, setValue] = useState("8.4");
  const [rows, setRows] = useState([
    { sgpa: "8.2", credits: "" },
    { sgpa: "8.6", credits: "" },
  ]);

  const a = fKey === "custom" ? Number(ca) : FORMULAS[fKey].a;
  const b = fKey === "custom" ? Number(cb) : FORMULAS[fKey].b;
  const formulaOk = Number.isFinite(a) && Number.isFinite(b) && b > 0;
  const toPct = (g) => Math.max(0, (g - a) * b);

  const num = value.trim() === "" ? NaN : Number(value);
  let result = null;
  let error = "";

  if (mode !== "s2c" && Number.isFinite(num) && formulaOk) {
    if (mode === "c2p") {
      if (num < 0 || num > 10) error = "GPA must be between 0 and 10.";
      else result = toPct(num);
    } else {
      if (num < 0 || num > 100) error = "Percentage must be between 0 and 100.";
      else result = num / b + a;
    }
  }

  let cgpa = null;
  let weighted = false;
  let sError = "";
  if (mode === "s2c") {
    const filled = rows.filter((r) => r.sgpa.trim() !== "");
    const bad = filled.some((r) => !Number.isFinite(Number(r.sgpa)) || Number(r.sgpa) < 0 || Number(r.sgpa) > 10);
    const hasCred = filled.some((r) => r.credits.trim() !== "");
    const badCred = hasCred && filled.some((r) => !(Number(r.credits) > 0));
    if (filled.length === 0) sError = "Enter at least one SGPA.";
    else if (bad) sError = "Every SGPA must be between 0 and 10.";
    else if (badCred) sError = "Enter credits for every semester, or leave all credits blank.";
    else if (hasCred) {
      const tc = filled.reduce((s, r) => s + Number(r.credits), 0);
      cgpa = filled.reduce((s, r) => s + Number(r.sgpa) * Number(r.credits), 0) / tc;
      weighted = true;
    } else {
      cgpa = filled.reduce((s, r) => s + Number(r.sgpa), 0) / filled.length;
    }
  }

  const setRow = (i, k, v) => setRows(rows.map((r, idx) => (idx === i ? { ...r, [k]: v } : r)));
  const addRow = () => rows.length < 12 && setRows([...rows, { sgpa: "", credits: "" }]);
  const removeRow = (i) => rows.length > 1 && setRows(rows.filter((_, idx) => idx !== i));

  const pill = (on) =>
    `rounded-lg px-4 py-2.5 text-sm font-medium ${on ? "bg-plum-600 text-white" : "border border-plum-200 bg-white text-ink"}`;

  return (
    <>
      <PageHeader
        icon="🎓"
        title="CGPA / SGPA Calculator"
        subtitle="Convert CGPA or SGPA to percentage, percentage to CGPA, and combine semester SGPAs into a CGPA."
      />
      <div className="space-y-5">
        <div className="flex flex-wrap gap-2" role="tablist">
          <button role="tab" aria-selected={mode === "c2p"} onClick={() => { setMode("c2p"); setValue("8.4"); }} className={pill(mode === "c2p")}>CGPA / SGPA → %</button>
          <button role="tab" aria-selected={mode === "p2c"} onClick={() => { setMode("p2c"); setValue("80"); }} className={pill(mode === "p2c")}>% → CGPA</button>
          <button role="tab" aria-selected={mode === "s2c"} onClick={() => setMode("s2c")} className={pill(mode === "s2c")}>SGPA → CGPA</button>
        </div>

        <div className={cardCls}>
          <label htmlFor="f" className="mb-1 block text-sm font-medium text-muted">Percentage formula</label>
          <select id="f" value={fKey} onChange={(e) => setFKey(e.target.value)} className={inputCls}>
            {Object.entries(FORMULAS).map(([k, f]) => <option key={k} value={k}>{f.label}</option>)}
          </select>

          {fKey === "custom" && (
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="ca" className="mb-1 block text-sm font-medium text-muted">Subtract (a)</label>
                <input id="ca" type="number" step="0.01" value={ca} onChange={(e) => setCa(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label htmlFor="cb" className="mb-1 block text-sm font-medium text-muted">Multiply (b)</label>
                <input id="cb" type="number" step="0.01" value={cb} onChange={(e) => setCb(e.target.value)} className={inputCls} />
              </div>
              <p className="col-span-2 text-xs text-muted">Percentage = (GPA − a) × b</p>
            </div>
          )}

          {mode !== "s2c" && (
            <>
              <label htmlFor="v" className="mb-1 mt-4 block text-sm font-medium text-muted">
                {mode === "c2p" ? "Your CGPA or SGPA (0 - 10)" : "Your percentage (0 - 100)"}
              </label>
              <input id="v" type="number" inputMode="decimal" step="0.01" value={value} onChange={(e) => setValue(e.target.value)} className={inputCls} />

              <div className="mt-5 rounded-xl bg-plum-50 p-4" aria-live="polite">
                {error ? (
                  <p role="alert" className="text-red-600">{error}</p>
                ) : result !== null ? (
                  <>
                    <p className="text-sm text-muted">{mode === "c2p" ? `GPA ${num} =` : `${num}% =`}</p>
                    <p className="text-3xl font-bold text-plum-600">
                      {mode === "c2p" ? `${result.toFixed(2)}%` : `${result.toFixed(2)} CGPA`}
                    </p>
                  </>
                ) : (
                  <p className="text-muted">Enter a valid number.</p>
                )}
              </div>
            </>
          )}

          {mode === "s2c" && (
            <>
              <p className="mb-2 mt-4 text-sm font-medium text-muted">Semesters (credits are optional)</p>
              <div className="space-y-2">
                {rows.map((r, i) => (
                  <div key={i} className="grid grid-cols-[auto_1fr_1fr_auto] items-center gap-2">
                    <span className="w-14 text-sm text-muted">Sem {i + 1}</span>
                    <input
                      type="number" step="0.01" inputMode="decimal" placeholder="SGPA" aria-label={`Semester ${i + 1} SGPA`}
                      value={r.sgpa} onChange={(e) => setRow(i, "sgpa", e.target.value)} className={inputCls}
                    />
                    <input
                      type="number" step="0.5" inputMode="decimal" placeholder="Credits" aria-label={`Semester ${i + 1} credits`}
                      value={r.credits} onChange={(e) => setRow(i, "credits", e.target.value)} className={inputCls}
                    />
                    <button
                      onClick={() => removeRow(i)} disabled={rows.length === 1} aria-label={`Remove semester ${i + 1}`}
                      className="h-11 w-11 rounded-lg border border-plum-200 text-plum-600 hover:bg-plum-50 disabled:opacity-40"
                    >✕</button>
                  </div>
                ))}
              </div>
              <button onClick={addRow} disabled={rows.length >= 12} className={`${btnCls} mt-3`}>+ Add semester</button>

              <div className="mt-5 rounded-xl bg-plum-50 p-4" aria-live="polite">
                {sError ? (
                  <p role="alert" className="text-red-600">{sError}</p>
                ) : cgpa !== null ? (
                  <>
                    <p className="text-sm text-muted">Your CGPA ({weighted ? "credit-weighted" : "simple average"})</p>
                    <p className="text-3xl font-bold text-plum-600">{cgpa.toFixed(2)}</p>
                    {formulaOk && (
                      <p className="mt-1 text-muted">≈ <span className="font-semibold text-ink">{toPct(cgpa).toFixed(2)}%</span> with the selected formula</p>
                    )}
                  </>
                ) : null}
              </div>
            </>
          )}

          <p className="mt-3 text-xs text-muted">
            This is an indicative conversion. Always follow the official formula of your university or board.
          </p>
        </div>

        {formulaOk && mode !== "s2c" && (
          <div className={cardCls}>
            <h2 className="mb-3 font-semibold">Quick table</h2>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {[10, 9.5, 9, 8.5, 8, 7.5, 7, 6.5, 6].map((c) => (
                <div key={c} className="flex justify-between rounded-lg bg-plum-50 px-3 py-2 text-sm">
                  <span className="text-muted">{c}</span>
                  <span className="font-medium">{toPct(c).toFixed(2)}%</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}