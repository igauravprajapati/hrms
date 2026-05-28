import { Check, Send, X } from "lucide-react";
import { useState } from "react";
import StatusPill from "../components/StatusPill";
import { leaveRequests } from "../data/demoData";
import { useAuth } from "../context/AuthContext";
import { canManagePeople } from "../utils/access";

export default function Leaves() {
  const { role, user } = useAuth();
  const [type, setType] = useState("casual");
  const [leaves, setLeaves] = useState(leaveRequests);
  const [form, setForm] = useState({ from: "", to: "", reason: "" });
  const visibleLeaves = canManagePeople(role) ? leaves : leaves.filter((leave) => leave.employee === user.name);

  function formatDate(value) {
    return value ? new Date(value).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "";
  }

  function daysBetween(from, to) {
    if (!from || !to) return 1;
    return Math.max(1, Math.ceil((new Date(to) - new Date(from)) / 86400000) + 1);
  }

  function submitLeave(event) {
    event.preventDefault();
    const label = {
      casual: "Casual Leave",
      sick: "Sick Leave",
      earned: "Earned Leave",
      work_from_home: "Work From Home"
    }[type];
    setLeaves((current) => [
      {
        id: crypto.randomUUID(),
        employee: user.name,
        type: label,
        from: formatDate(form.from),
        to: formatDate(form.to),
        days: daysBetween(form.from, form.to),
        status: "Pending",
        reason: form.reason
      },
      ...current
    ]);
    setForm({ from: "", to: "", reason: "" });
  }

  function decideLeave(id, status) {
    setLeaves((current) => current.map((leave) => (leave.id === id ? { ...leave, status } : leave)));
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.9fr_1.5fr]">
      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
        <h2 className="text-lg font-semibold text-ink">Apply Leave</h2>
        <form onSubmit={submitLeave} className="mt-5 space-y-4">
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Leave type</span>
            <select value={type} onChange={(event) => setType(event.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2">
              <option value="casual">Casual Leave</option>
              <option value="sick">Sick Leave</option>
              <option value="earned">Earned Leave</option>
              <option value="work_from_home">Work From Home</option>
            </select>
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-medium text-slate-700">From</span>
              <input required type="date" value={form.from} onChange={(event) => setForm((current) => ({ ...current, from: event.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">To</span>
              <input required type="date" value={form.to} onChange={(event) => setForm((current) => ({ ...current, to: event.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" />
            </label>
          </div>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Reason</span>
            <textarea required rows="4" value={form.reason} onChange={(event) => setForm((current) => ({ ...current, reason: event.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" placeholder="Add leave reason" />
          </label>
          <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-ocean px-4 py-2.5 text-sm font-semibold text-white">
            <Send size={18} />
            Submit Request
          </button>
          <p className="text-xs leading-5 text-slate-500">Submission triggers backend email generation for HR, manager, and employee.</p>
        </form>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
        <h2 className="text-lg font-semibold text-ink">Leave Requests</h2>
        <div className="mt-5 space-y-3">
          {visibleLeaves.map((leave) => (
            <article key={leave.id} className="rounded-lg border border-slate-200 p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="font-semibold text-ink">{leave.employee}</p>
                  <p className="text-sm text-slate-600">{leave.type} · {leave.from} to {leave.to} · {leave.days} day(s)</p>
                  <p className="mt-2 text-sm text-slate-500">{leave.reason}</p>
                </div>
                <StatusPill>{leave.status}</StatusPill>
              </div>
              {canManagePeople(role) && leave.status === "Pending" && (
                <div className="mt-4 flex gap-2">
                  <button onClick={() => decideLeave(leave.id, "Approved")} className="inline-flex items-center gap-2 rounded-lg bg-mint px-3 py-2 text-sm font-semibold text-white">
                    <Check size={16} />
                    Approve
                  </button>
                  <button onClick={() => decideLeave(leave.id, "Rejected")} className="inline-flex items-center gap-2 rounded-lg bg-rose px-3 py-2 text-sm font-semibold text-white">
                    <X size={16} />
                    Reject
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
