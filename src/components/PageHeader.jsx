export default function PageHeader({ icon, title, subtitle }) {
  return (
    <div className="mb-6">
      <h1 className="text-2xl font-bold text-ink sm:text-3xl">
        <span className="mr-2">{icon}</span>
        {title}
      </h1>
      {subtitle && <p className="mt-1 text-muted">{subtitle}</p>}
    </div>
  );
}
