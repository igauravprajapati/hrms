import { Bell, CheckCircle2, Clock, Mail, RefreshCw, Search, ShieldCheck } from "lucide-react";
import { useMemo, useState } from "react";
import StatusPill from "../components/StatusPill";
import { downloadTextFile } from "../utils/download";

const initialRequests = [
  {
    id: "lic-1",
    company: "BrightPath Solutions Pvt. Ltd.",
    contact: "Ananya Verma",
    email: "ananya@brightpath.in",
    employees: 82,
    requestedPlan: "Pro",
    months: 2,
    status: "Requested",
    requestedAt: "28 May 2026",
    expiresAt: null,
    notes: "Wants to continue after trial with attendance, payroll, and documents."
  },
  {
    id: "lic-2",
    company: "NorthStar Digital",
    contact: "Rahul Sethi",
    email: "rahul@northstar.co",
    employees: 240,
    requestedPlan: "Pro Max",
    months: 6,
    status: "Active",
    requestedAt: "10 May 2026",
    expiresAt: "10 Nov 2026",
    notes: "Large team license with payroll enabled."
  },
  {
    id: "lic-3",
    company: "TrialWorks Labs",
    contact: "Priya Menon",
    email: "priya@trialworks.ai",
    employees: 32,
    requestedPlan: "Pro",
    months: 1,
    status: "Expiring Soon",
    requestedAt: "01 May 2026",
    expiresAt: "01 Jun 2026",
    notes: "Send renewal reminder before expiry."
  }
];

export default function Licenses() {
  const [requests, setRequests] = useState(initialRequests);
  const [query, setQuery] = useState("");
  const [plan, setPlan] = useState("Pro");
  const [months, setMonths] = useState(2);

  const filteredRequests = useMemo(
    () => requests.filter((request) => request.company.toLowerCase().includes(query.toLowerCase()) || request.email.toLowerCase().includes(query.toLowerCase())),
    [query, requests]
  );
  const activeCount = requests.filter((request) => request.status === "Active").length;
  const pendingCount = requests.filter((request) => request.status === "Requested").length;
  const renewalCount = requests.filter((request) => request.status === "Expiring Soon").length;

  function expiryFromMonths(value) {
    const date = new Date();
    date.setMonth(date.getMonth() + Number(value));
    return date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
  }

  function approveLicense(id) {
    setRequests((current) =>
      current.map((request) =>
        request.id === id
          ? {
              ...request,
              requestedPlan: plan,
              months,
              status: "Active",
              expiresAt: expiryFromMonths(months),
              notes: `Approved ${plan} for ${months} month(s). Renewal reminders enabled.`
            }
          : request
      )
    );
  }

  function renewLicense(id) {
    setRequests((current) =>
      current.map((request) =>
        request.id === id
          ? {
              ...request,
              status: "Active",
              months,
              expiresAt: expiryFromMonths(months),
              notes: `Renewed for ${months} month(s).`
            }
          : request
      )
    );
  }

  function rejectLicense(id) {
    setRequests((current) => current.map((request) => (request.id === id ? { ...request, status: "Rejected", notes: "Request rejected by system admin." } : request)));
  }

  function sendReminder(request) {
    setRequests((current) =>
      current.map((item) => (item.id === request.id ? { ...item, notes: `Renewal reminder sent to ${request.email}.` } : item))
    );
    window.alert(`Renewal reminder sent to ${request.email}`);
  }

  function exportLicenses() {
    const lines = requests.map((request) => `${request.company}, ${request.email}, ${request.requestedPlan}, ${request.status}, expires ${request.expiresAt || "not active"}`);
    downloadTextFile("sysdaldyn-license-report.txt", `SYSDALDYN HRMS License Report\n\n${lines.join("\n")}`);
  }

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-ink">Client License Management</h2>
            <p className="text-sm leading-6 text-slate-500">Approve external companies after payment, set plan duration, track expiry, and send renewal reminders.</p>
          </div>
          <button onClick={exportLicenses} className="inline-flex items-center justify-center gap-2 rounded-lg bg-ocean px-4 py-2 text-sm font-semibold text-white">
            <ShieldCheck size={18} />
            Export Report
          </button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <Summary label="Active Licenses" value={activeCount} icon={CheckCircle2} />
        <Summary label="Pending Requests" value={pendingCount} icon={Clock} />
        <Summary label="Renewals Due" value={renewalCount} icon={Bell} />
      </section>

      <section className="grid gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-soft lg:grid-cols-[1fr_0.8fr_0.6fr]">
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Search company</span>
          <div className="mt-1 flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2">
            <Search size={17} className="text-slate-400" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} className="w-full outline-none" placeholder="Company or email" />
          </div>
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Plan to approve</span>
          <select value={plan} onChange={(event) => setPlan(event.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5">
            <option>Pro</option>
            <option>Pro Max</option>
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">License months</span>
          <input value={months} min="1" type="number" onChange={(event) => setMonths(Number(event.target.value))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5" />
        </label>
      </section>

      <section className="space-y-3">
        {filteredRequests.map((request) => (
          <article key={request.id} className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-lg font-semibold text-ink">{request.company}</h3>
                  <StatusPill>{request.status}</StatusPill>
                </div>
                <p className="mt-2 text-sm text-slate-600">{request.contact} · {request.email} · {request.employees} employees</p>
                <p className="mt-1 text-sm text-slate-600">Requested: {request.requestedPlan} for {request.months} month(s)</p>
                <p className="mt-1 text-sm text-slate-600">Expires: {request.expiresAt || "Not activated yet"}</p>
                <p className="mt-3 text-sm leading-6 text-slate-500">{request.notes}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {request.status === "Requested" && (
                  <>
                    <button onClick={() => approveLicense(request.id)} className="inline-flex items-center gap-2 rounded-lg bg-mint px-3 py-2 text-sm font-semibold text-white">
                      <CheckCircle2 size={16} />
                      Approve
                    </button>
                    <button onClick={() => rejectLicense(request.id)} className="rounded-lg bg-rose px-3 py-2 text-sm font-semibold text-white">Reject</button>
                  </>
                )}
                {request.status !== "Requested" && request.status !== "Rejected" && (
                  <button onClick={() => renewLicense(request.id)} className="inline-flex items-center gap-2 rounded-lg bg-ocean px-3 py-2 text-sm font-semibold text-white">
                    <RefreshCw size={16} />
                    Renew
                  </button>
                )}
                <button onClick={() => sendReminder(request)} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700">
                  <Mail size={16} />
                  Reminder
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

function Summary({ label, value, icon: Icon }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">{label}</p>
          <p className="mt-2 text-2xl font-semibold text-ink">{value}</p>
        </div>
        <span className="grid h-11 w-11 place-items-center rounded-lg bg-ocean/10 text-ocean">
          <Icon size={22} />
        </span>
      </div>
    </section>
  );
}
