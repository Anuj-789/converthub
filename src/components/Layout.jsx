import { useEffect, useState } from "react";
import { NavLink, Outlet, Link, useLocation } from "react-router-dom";
import Logo from "./Logo.jsx";
import { groups, modules } from "../data/modules.js";
import { DEV } from "../data/config.js";

export default function Layout() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
    if (modules.some((m) => m.path === pathname)) {
      try {
        const old = JSON.parse(localStorage.getItem("ch_recent") || "[]");
        const next = [pathname, ...old.filter((p) => p !== pathname)].slice(0, 4);
        localStorage.setItem("ch_recent", JSON.stringify(next));
      } catch {}
    }
  }, [pathname]);

  const term = q.trim().toLowerCase();
  const filtered = groups
    .map((g) => ({
      ...g,
      items: g.items.filter((i) => !term || (i.title + " " + i.desc).toLowerCase().includes(term)),
    }))
    .filter((g) => g.items.length);

  const linkCls = ({ isActive }) =>
    `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium ${
      isActive ? "bg-plum-600 text-white" : "text-ink hover:bg-plum-50"
    }`;

  return (
    <div className="min-h-screen lg:flex">
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-plum-100 bg-white px-4 py-2 lg:hidden">
        <Link to="/"><Logo size={40} /></Link>
        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="h-11 w-11 rounded-lg border border-plum-200 text-xl text-plum-600"
        >
          {open ? "✕" : "☰"}
        </button>
      </header>

      <aside
        className={`${open ? "block" : "hidden"} fixed inset-x-0 bottom-0 top-[61px] z-20 overflow-y-auto border-r border-plum-100 bg-white p-4 lg:sticky lg:top-0 lg:z-10 lg:block lg:h-screen lg:w-72 lg:shrink-0 lg:self-start lg:overflow-y-auto`}
      >
        <Link to="/" className="mb-5 mt-1 hidden lg:block"><Logo size={52} /></Link>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search converters..."
          aria-label="Search converters"
          className="mb-4 w-full rounded-lg border border-plum-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-plum-500"
        />
        <nav className="space-y-5 pb-6">
          <NavLink to="/" end className={linkCls}><span>🏠</span>Dashboard</NavLink>
          {filtered.map((g) => (
            <div key={g.name}>
              <p className="mb-1 px-3 text-xs font-semibold uppercase tracking-wide text-plum-400">{g.name}</p>
              {g.items.map((i) => (
                <NavLink key={i.path} to={i.path} className={linkCls}>
                  <span>{i.icon}</span>{i.title}
                </NavLink>
              ))}
            </div>
          ))}
          {!filtered.length && <p className="px-3 text-sm text-muted">No converter found.</p>}
          <div>
            <p className="mb-1 px-3 text-xs font-semibold uppercase tracking-wide text-plum-400">More</p>
            <NavLink to="/about" className={linkCls}><span>💬</span>About & Contact</NavLink>
          </div>
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <main className="mx-auto w-full max-w-4xl flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
        <footer className="border-t border-plum-100 bg-white p-4 text-center text-sm text-muted">
          © {new Date().getFullYear()} ConvertHub · Developed by {DEV.name} · By: {DEV.tag}
        </footer>
      </div>
    </div>
  );
}
