export default function Header() {
  const today = new Date();
  const formattedDate = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(today);

  return (
    <div className="mb-8">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-600">
        Dashboard
      </p>
      <h1 className="mt-2 text-3xl font-bold text-slate-900">
        Posyandu Digital
      </h1>
      <p className="mt-1 text-sm text-slate-500">{formattedDate}</p>
    </div>
  );
}