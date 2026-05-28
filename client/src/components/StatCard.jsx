export default function StatCard({ icon: Icon, label, value, tone = "ocean" }) {
  const tones = {
    ocean: "bg-ocean/10 text-ocean",
    mint: "bg-mint/10 text-mint",
    amber: "bg-amber/20 text-amber",
    rose: "bg-rose/10 text-rose"
  };

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-soft">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500">{label}</p>
          <p className="mt-2 text-2xl font-semibold text-ink">{value}</p>
        </div>
        <span className={`grid h-11 w-11 place-items-center rounded-lg ${tones[tone]}`}>
          <Icon size={22} />
        </span>
      </div>
    </section>
  );
}
