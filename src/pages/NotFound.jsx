import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <p className="text-6xl">🧭</p>
      <h1 className="mt-4 text-2xl font-bold">Page not found</h1>
      <p className="mt-1 text-muted">This link is wrong or the page was removed.</p>
      <Link to="/" className="mt-5 inline-block rounded-lg bg-plum-600 px-4 py-2.5 font-medium text-white">Go to home</Link>
    </div>
  );
}
