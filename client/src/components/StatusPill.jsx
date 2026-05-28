export default function StatusPill({ children }) {
  const value = String(children).toLowerCase();
  const color =
    value.includes("approved") || value.includes("paid") || value.includes("active") || value.includes("present")
      ? "bg-mint/10 text-mint"
      : value.includes("pending") || value.includes("probation") || value.includes("processed")
        ? "bg-amber/20 text-amber"
        : value.includes("reject") || value.includes("late")
          ? "bg-rose/10 text-rose"
          : "bg-slate-100 text-slate-600";

  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${color}`}>{children}</span>;
}
