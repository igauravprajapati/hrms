import { Clock, LogIn, LogOut } from "lucide-react";
import { useMemo, useState } from "react";
import StatusPill from "../components/StatusPill";
import { attendance } from "../data/demoData";
import { useAuth } from "../context/AuthContext";
import { canManagePeople } from "../utils/access";

export default function Attendance() {
  const { role, user } = useAuth();
  const today = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
  const [records, setRecords] = useState(attendance);
  const visibleRecords = useMemo(
    () => (canManagePeople(role) ? records : records.filter((item) => item.employee === user.name)),
    [records, role, user.name]
  );

  function timeNow() {
    return new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  }

  function checkIn() {
    setRecords((current) => {
      const existing = current.find((item) => item.employee === user.name && item.date === today);
      if (existing) {
        return current.map((item) => (item.id === existing.id ? { ...item, checkIn: item.checkIn === "-" ? timeNow() : item.checkIn, status: "Present" } : item));
      }
      return [
        { id: crypto.randomUUID(), employee: user.name, date: today, checkIn: timeNow(), checkOut: "-", mode: "Office", status: "Present" },
        ...current
      ];
    });
  }

  function checkOut() {
    setRecords((current) =>
      current.map((item) => (item.employee === user.name && item.date === today ? { ...item, checkOut: timeNow() } : item))
    );
  }

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-ink">Attendance</h2>
            <p className="text-sm text-slate-500">Mark today’s check-in and monitor team attendance.</p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <button onClick={checkIn} className="inline-flex items-center justify-center gap-2 rounded-lg bg-mint px-4 py-2 text-sm font-semibold text-white">
              <LogIn size={18} />
              Check In
            </button>
            <button onClick={checkOut} className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700">
              <LogOut size={18} />
              Check Out
            </button>
          </div>
        </div>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="text-xs uppercase text-slate-500">
              <tr>
                <th className="py-3">Employee</th>
                <th>Date</th>
                <th>Check In</th>
                <th>Check Out</th>
                <th>Mode</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibleRecords.map((item) => (
                <tr key={item.id}>
                  <td className="py-3 font-medium text-ink">{item.employee}</td>
                  <td>{item.date}</td>
                  <td className="inline-flex items-center gap-2 py-3"><Clock size={16} /> {item.checkIn}</td>
                  <td>{item.checkOut}</td>
                  <td>{item.mode}</td>
                  <td><StatusPill>{item.status}</StatusPill></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
