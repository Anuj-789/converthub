import { useEffect, useState } from "react";
import PageHeader from "../components/PageHeader.jsx";
import Loader from "../components/Loader.jsx";
import ErrorBox from "../components/ErrorBox.jsx";
import useDebounce from "../hooks/useDebounce.js";
import useLocalStorage from "../hooks/useLocalStorage.js";
import { inputCls, cardCls, btnCls } from "../utils/format.js";
import { toInputDate } from "../utils/dates.js";

const CODES = {
  0: ["Clear sky", "☀️"], 1: ["Mainly clear", "🌤️"], 2: ["Partly cloudy", "⛅"], 3: ["Overcast", "☁️"],
  45: ["Fog", "🌫️"], 48: ["Rime fog", "🌫️"], 51: ["Light drizzle", "🌦️"], 53: ["Drizzle", "🌦️"], 55: ["Heavy drizzle", "🌧️"],
  61: ["Light rain", "🌧️"], 63: ["Rain", "🌧️"], 65: ["Heavy rain", "🌧️"], 71: ["Light snow", "🌨️"], 73: ["Snow", "❄️"],
  75: ["Heavy snow", "❄️"], 80: ["Rain showers", "🌦️"], 81: ["Rain showers", "🌧️"], 82: ["Violent showers", "⛈️"],
  95: ["Thunderstorm", "⛈️"], 96: ["Thunderstorm, hail", "⛈️"], 99: ["Thunderstorm, hail", "⛈️"],
};
const code = (c) => CODES[c] || ["Unknown", "🌡️"];

const TEMP = { C: (v) => v, F: (v) => (v * 9) / 5 + 32, K: (v) => v + 273.15 };
const WIND = { "km/h": (v) => v, "m/s": (v) => v / 3.6, mph: (v) => v / 1.609344 };

export default function Weather() {
  const [place, setPlace] = useLocalStorage("ch_place", { name: "New Delhi", country: "India", lat: 28.6139, lon: 77.209 });
  const [query, setQuery] = useState("");
  const dq = useDebounce(query.trim(), 450);
  const [results, setResults] = useState([]);
  const [searchErr, setSearchErr] = useState("");

  const [tUnit, setTUnit] = useLocalStorage("ch_tunit", "C");
  const [wUnit, setWUnit] = useLocalStorage("ch_wunit", "km/h");

  const [wx, setWx] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const today = toInputDate(new Date());
  const weekAgo = (() => { const d = new Date(); d.setDate(d.getDate() - 7); return toInputDate(d); })();
  const yesterday = (() => { const d = new Date(); d.setDate(d.getDate() - 1); return toInputDate(d); })();
  const [start, setStart] = useState(weekAgo);
  const [end, setEnd] = useState(yesterday);
  const [hist, setHist] = useState(null);
  const [histLoading, setHistLoading] = useState(false);
  const [histErr, setHistErr] = useState("");

  const T = (v) => (v === null || v === undefined ? "—" : `${TEMP[tUnit](v).toFixed(1)}°${tUnit}`);
  const W = (v) => (v === null || v === undefined ? "—" : `${WIND[wUnit](v).toFixed(1)} ${wUnit}`);

  useEffect(() => {
    if (dq.length < 2) { setResults([]); setSearchErr(""); return; }
    let alive = true;
    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(dq)}&count=6&language=en`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        if (!alive) return;
        setResults(d.results || []);
        setSearchErr(d.results ? "" : "No city found with that name.");
      })
      .catch(() => alive && setSearchErr("Search failed."));
    return () => { alive = false; };
  }, [dq]);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${place.lat}&longitude=${place.lon}` +
      `&current=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,wind_speed_10m,surface_pressure,weather_code` +
      `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum&forecast_days=7&timezone=auto`;
    fetch(url)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => { if (alive) { setWx(d); setError(""); } })
      .catch(() => alive && setError("Could not load weather. Check your internet."))
      .finally(() => alive && setLoading(false));
    return () => { alive = false; };
  }, [place]);

  function pick(r) {
    setPlace({ name: r.name, country: r.country || "", lat: r.latitude, lon: r.longitude });
    setQuery("");
    setResults([]);
    setHist(null);
  }

  function locate() {
    if (!navigator.geolocation) { setSearchErr("Your browser does not support location."); return; }
    navigator.geolocation.getCurrentPosition(
      (p) => setPlace({ name: "My location", country: "", lat: p.coords.latitude, lon: p.coords.longitude }),
      () => setSearchErr("Location permission was denied.")
    );
  }

  async function loadHistory() {
    if (!start || !end || start > end) { setHistErr("Choose a valid date range."); return; }
    setHistLoading(true);
    setHistErr("");
    try {
      const r = await fetch(
        `https://archive-api.open-meteo.com/v1/archive?latitude=${place.lat}&longitude=${place.lon}` +
        `&start_date=${start}&end_date=${end}&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=auto`
      );
      if (!r.ok) throw new Error();
      setHist(await r.json());
    } catch {
      setHist(null);
      setHistErr("Could not load past data. Try a shorter date range.");
    } finally {
      setHistLoading(false);
    }
  }

  const cur = wx?.current;
  const pill = (active) =>
    `rounded-md px-3 py-2 text-sm ${active ? "bg-plum-600 text-white" : "border border-plum-200 bg-white text-ink"}`;

  return (
    <>
      <PageHeader icon="⛅" title="Weather" subtitle="Live conditions, 7-day forecast and past weather." />
      <div className="space-y-5">
        <div className={cardCls}>
          <label htmlFor="city" className="mb-1 block text-sm font-medium text-muted">Search city</label>
          <div className="flex gap-2">
            <input id="city" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="e.g. Mumbai" className={inputCls} />
            <button onClick={locate} className={btnCls} aria-label="Use my location">📍</button>
          </div>
          {searchErr && <p className="mt-2 text-sm text-muted">{searchErr}</p>}
          {results.length > 0 && (
            <ul className="mt-2 divide-y divide-plum-100 rounded-lg border border-plum-100">
              {results.map((r) => (
                <li key={r.id}>
                  <button onClick={() => pick(r)} className="w-full px-3 py-2.5 text-left text-sm hover:bg-plum-50">
                    {r.name}{r.admin1 ? `, ${r.admin1}` : ""}{r.country ? `, ${r.country}` : ""}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex flex-wrap gap-4">
          <div className="flex gap-1" role="group" aria-label="Temperature unit">
            {Object.keys(TEMP).map((u) => <button key={u} onClick={() => setTUnit(u)} className={pill(u === tUnit)}>°{u}</button>)}
          </div>
          <div className="flex gap-1" role="group" aria-label="Wind unit">
            {Object.keys(WIND).map((u) => <button key={u} onClick={() => setWUnit(u)} className={pill(u === wUnit)}>{u}</button>)}
          </div>
        </div>

        {loading && <Loader text="Loading weather..." />}
        <ErrorBox message={error} />

        {!loading && cur && (
          <>
            <div className="rounded-2xl bg-gradient-to-br from-plum-600 to-plum-700 p-6 text-white">
              <p className="text-sm text-plum-100">{place.name}{place.country ? `, ${place.country}` : ""} · now</p>
              <div className="mt-2 flex items-center gap-4">
                <span className="text-6xl" aria-hidden="true">{code(cur.weather_code)[1]}</span>
                <div>
                  <p className="text-5xl font-bold">{T(cur.temperature_2m)}</p>
                  <p className="text-plum-100">{code(cur.weather_code)[0]}</p>
                </div>
              </div>
              <dl className="mt-5 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                {[
                  ["Feels like", T(cur.apparent_temperature)],
                  ["Humidity", `${cur.relative_humidity_2m}%`],
                  ["Wind", W(cur.wind_speed_10m)],
                  ["Pressure", `${Math.round(cur.surface_pressure)} hPa`],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-lg bg-white/15 p-3">
                    <dt className="text-plum-100">{k}</dt>
                    <dd className="text-lg font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className={cardCls}>
              <h2 className="mb-3 font-semibold">7-day forecast</h2>
              <ul className="divide-y divide-plum-100">
                {wx.daily.time.map((d, i) => (
                  <li key={d} className="flex items-center justify-between gap-2 py-2.5 text-sm">
                    <span className="w-28 text-muted">
                      {new Date(d + "T00:00").toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}
                    </span>
                    <span title={code(wx.daily.weather_code[i])[0]} className="text-xl">{code(wx.daily.weather_code[i])[1]}</span>
                    <span className="text-muted">💧 {wx.daily.precipitation_sum[i]} mm</span>
                    <span className="font-medium">{T(wx.daily.temperature_2m_max[i])} / {T(wx.daily.temperature_2m_min[i])}</span>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}

        <div className={cardCls}>
          <h2 className="mb-3 font-semibold">Past weather</h2>
          <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
            <div>
              <label htmlFor="hs" className="mb-1 block text-sm font-medium text-muted">From</label>
              <input id="hs" type="date" max={today} value={start} onChange={(e) => setStart(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label htmlFor="he" className="mb-1 block text-sm font-medium text-muted">To</label>
              <input id="he" type="date" max={today} value={end} onChange={(e) => setEnd(e.target.value)} className={inputCls} />
            </div>
            <button onClick={loadHistory} className={btnCls} disabled={histLoading}>{histLoading ? "Loading..." : "Show"}</button>
          </div>
          <div className="mt-3"><ErrorBox message={histErr} /></div>
          {hist?.daily && (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-plum-100 text-muted">
                    <th className="py-2 pr-3">Date</th><th className="pr-3">Max</th><th className="pr-3">Min</th><th>Rain</th>
                  </tr>
                </thead>
                <tbody>
                  {hist.daily.time.map((d, i) => (
                    <tr key={d} className="border-b border-plum-100">
                      <td className="py-2 pr-3">{new Date(d + "T00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</td>
                      <td className="pr-3">{T(hist.daily.temperature_2m_max[i])}</td>
                      <td className="pr-3">{T(hist.daily.temperature_2m_min[i])}</td>
                      <td>{hist.daily.precipitation_sum[i] ?? "—"} mm</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <p className="mt-3 text-xs text-muted">Data: Open-Meteo. Very recent days may take a few days to appear.</p>
        </div>
      </div>
    </>
  );
}
