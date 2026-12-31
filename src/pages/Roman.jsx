import { useState } from "react";
import PageHeader from "../components/PageHeader.jsx";
import { inputCls, cardCls } from "../utils/format.js";

const MAP = [[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];

function toRoman(n) {
  let out = "";
  for (const [v, s] of MAP) while (n >= v) { out += s; n -= v; }
  return out;
}
function fromRoman(s) {
  const vals = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    const c = vals[s[i]], n = vals[s[i + 1]] || 0;
    total += c < n ? -c : c;
  }
  return toRoman(total) === s ? total : null;
}

export default function Roman() {
  const [num, setNum] = useState("2027");
  const [rom, setRom] = useState("");

  const n = Number(num);
  const numOk = num !== "" && Number.isInteger(n) && n >= 1 && n <= 3999;
  const r = rom.trim().toUpperCase();
  const romVal = r ? fromRoman(r) : null;

  return (
    <>
      <PageHeader icon="🏛️" title="Roman Numerals" subtitle="Convert numbers to Roman numerals and back (1 - 3999)." />
      <div className="grid gap-5 sm:grid-cols-2">
        <div className={cardCls}>
          <h2 className="mb-3 font-semibold">Number → Roman</h2>
          <label htmlFor="n" className="mb-1 block text-sm font-medium text-muted">Number</label>
          <input id="n" type="number" min="1" max="3999" value={num} onChange={(e) => setNum(e.target.value)} className={inputCls} />
          <div className="mt-4 rounded-xl bg-plum-50 p-4" aria-live="polite">
            {numOk ? <p className="break-all text-3xl font-bold text-plum-700">{toRoman(n)}</p>
              : <p className="text-muted">Enter a number between 1 and 3999.</p>}
          </div>
        </div>
        <div className={cardCls}>
          <h2 className="mb-3 font-semibold">Roman → Number</h2>
          <label htmlFor="r" className="mb-1 block text-sm font-medium text-muted">Roman numeral</label>
          <input id="r" value={rom} onChange={(e) => setRom(e.target.value)} placeholder="MMXXVII" className={`${inputCls} uppercase`} />
          <div className="mt-4 rounded-xl bg-plum-50 p-4" aria-live="polite">
            {!r ? <p className="text-muted">Type a Roman numeral.</p>
              : romVal ? <p className="text-3xl font-bold text-plum-700">{romVal}</p>
              : <p className="text-red-600">This is not a valid Roman numeral.</p>}
          </div>
        </div>
      </div>
    </>
  );
}
