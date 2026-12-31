export function formatNum(n) {
  if (n === null || n === undefined || !Number.isFinite(n)) return "—";
  if (n === 0) return "0";
  const a = Math.abs(n);
  if (a >= 1e15 || a < 1e-6) return n.toExponential(4);
  return new Intl.NumberFormat("en-IN", { maximumSignificantDigits: 10 }).format(n);
}

export const inputCls =
  "w-full rounded-lg border border-plum-200 bg-white px-3 py-2.5 text-ink focus:outline-none focus:ring-2 focus:ring-plum-500";
export const btnCls =
  "inline-flex items-center justify-center rounded-lg bg-plum-600 px-4 py-2.5 font-medium text-white hover:bg-plum-700 focus:outline-none focus:ring-2 focus:ring-plum-400 disabled:opacity-60";
export const cardCls = "rounded-2xl border border-plum-100 bg-white p-5 shadow-sm";
