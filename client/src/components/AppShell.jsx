import {
  Bell,
  BriefcaseBusiness,
  CalendarCheck,
  ClipboardList,
  FileText,
  Home,
  KeyRound,
  LogOut,
  Menu,
  Users,
  WalletCards,
  X
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { useState } from "react";
import { notifications } from "../data/demoData";
import { useAuth } from "../context/AuthContext";
import { roleLabels } from "../utils/access";

const nav = [
  { to: "/", label: "Dashboard", icon: Home },
  { to: "/attendance", label: "Attendance", icon: CalendarCheck },
  { to: "/leaves", label: "Leaves", icon: ClipboardList },
  { to: "/employees", label: "Employees", icon: Users },
  { to: "/assets", label: "Assets", icon: BriefcaseBusiness },
  { to: "/payroll", label: "Payroll", icon: WalletCards },
  { to: "/documents", label: "Documents", icon: FileText },
  { to: "/licenses", label: "Licenses", icon: KeyRound, internalAdminOnly: true }
];

export default function AppShell({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [licenseFormOpen, setLicenseFormOpen] = useState(false);
  const [licenseRequest, setLicenseRequest] = useState({ plan: "Pro", months: 2, requested: false });
  const { user, role, logout } = useAuth();
  const isInternal = user.company?.accountType === "internal" || user.company?.subscriptionStatus === "free_internal";
  const trialEndsAt = user.company?.trialEndsAt ? new Date(user.company.trialEndsAt) : null;
  const trialDaysLeft = trialEndsAt ? Math.max(0, Math.ceil((trialEndsAt - new Date()) / (1000 * 60 * 60 * 24))) : null;
  const visibleNav = nav.filter((item) => !item.internalAdminOnly || (isInternal && role === "admin"));

  return (
    <div className="min-h-screen bg-cloud">
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-72 border-r border-slate-200 bg-white transition-transform lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5">
          <div>
            <p className="text-lg font-bold text-ink">SYSDALDYN HRMS</p>
            <p className="text-xs text-slate-500">People operations hub</p>
          </div>
          <button className="rounded-lg p-2 text-slate-500 lg:hidden" onClick={() => setSidebarOpen(false)} aria-label="Close menu">
            <X size={20} />
          </button>
        </div>

        <nav className="space-y-1 p-4">
          {visibleNav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  isActive ? "bg-ocean text-white" : "text-slate-600 hover:bg-slate-100 hover:text-ink"
                }`
              }
            >
              <item.icon size={18} />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur lg:px-6">
          <div className="flex items-center gap-3">
            <button className="rounded-lg p-2 text-slate-600 lg:hidden" onClick={() => setSidebarOpen(true)} aria-label="Open menu">
              <Menu size={22} />
            </button>
            <div>
              <p className="text-sm text-slate-500">Good morning, {user.name.split(" ")[0]}</p>
              <h1 className="text-base font-semibold text-ink sm:text-lg">{roleLabels[role]} Workspace</h1>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 sm:block">
              {user.company?.name || "Company Workspace"}
            </div>

            <div className="relative">
              <button
                className="relative rounded-lg border border-slate-200 bg-white p-2 text-slate-600"
                onClick={() => setNotificationsOpen((value) => !value)}
                aria-label="Open notifications"
              >
                <Bell size={20} />
                <span className="absolute right-1.5 top-1.5 h-2.5 w-2.5 rounded-full bg-rose" />
              </button>
              {notificationsOpen && (
                <div className="absolute right-0 mt-3 w-[min(22rem,calc(100vw-2rem))] rounded-lg border border-slate-200 bg-white p-3 shadow-soft">
                  <div className="mb-2 flex items-center justify-between">
                    <p className="font-semibold text-ink">Notifications</p>
                    <span className="text-xs text-slate-500">{notifications.filter((item) => item.unread).length} new</span>
                  </div>
                  <div className="max-h-80 space-y-2 overflow-auto scrollbar-thin">
                    {notifications.map((item) => (
                      <article key={item.id} className="rounded-lg bg-slate-50 p-3">
                        <p className="text-sm font-semibold text-ink">{item.title}</p>
                        <p className="mt-1 text-sm text-slate-600">{item.message}</p>
                      </article>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button onClick={logout} className="hidden rounded-lg border border-slate-200 bg-white p-2 text-slate-600 sm:block" aria-label="Logout">
              <LogOut size={20} />
            </button>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-4 py-6 lg:px-6">
          {trialDaysLeft !== null && user.company?.subscriptionStatus === "trialing" && !isInternal && (
            <div className="mb-6 rounded-lg border border-amber/40 bg-amber/10 p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-semibold text-ink">Free trial active</p>
                  <p className="text-sm text-slate-600">{trialDaysLeft} day(s) left. Upgrade to Pro or Pro Max to continue after the trial.</p>
                </div>
                <button
                  onClick={() => setLicenseFormOpen((value) => !value)}
                  className="rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-white"
                >
                  {licenseRequest.requested ? "Request Sent" : "Request License"}
                </button>
              </div>
              {licenseFormOpen && (
                <div className="mt-4 grid gap-3 rounded-lg bg-white p-4 sm:grid-cols-[1fr_1fr_auto]">
                  <label className="block">
                    <span className="text-xs font-semibold uppercase text-slate-500">Plan</span>
                    <select
                      value={licenseRequest.plan}
                      onChange={(event) => setLicenseRequest((current) => ({ ...current, plan: event.target.value }))}
                      className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
                    >
                      <option>Pro</option>
                      <option>Pro Max</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="text-xs font-semibold uppercase text-slate-500">Months</span>
                    <input
                      min="1"
                      type="number"
                      value={licenseRequest.months}
                      onChange={(event) => setLicenseRequest((current) => ({ ...current, months: Number(event.target.value) }))}
                      className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
                    />
                  </label>
                  <button
                    onClick={() => setLicenseRequest((current) => ({ ...current, requested: true }))}
                    className="self-end rounded-lg bg-ocean px-4 py-2 text-sm font-semibold text-white"
                  >
                    Submit
                  </button>
                  {licenseRequest.requested && (
                    <p className="text-sm text-slate-600 sm:col-span-3">
                      License request submitted to SYSDALDYN admin for {licenseRequest.plan} · {licenseRequest.months} month(s).
                    </p>
                  )}
                </div>
              )}
            </div>
          )}
          {children}
        </main>
        <footer className="border-t border-slate-200 bg-white px-4 py-6 lg:px-6">
          <div className="mx-auto grid max-w-7xl gap-4 text-sm text-slate-600 md:grid-cols-3">
            <div>
              <p className="font-semibold text-ink">SYSDALDYN Consultancy Pvt. Ltd.</p>
              <p className="mt-1">HRMS for attendance, leaves, payroll, assets, and documents.</p>
            </div>
            <div>
              <p className="font-semibold text-ink">Contact</p>
              <p className="mt-1">contact@sysdaldyn.com · +91 98765 43210</p>
            </div>
            <div>
              <p className="font-semibold text-ink">Office</p>
              <p className="mt-1">Noida, Uttar Pradesh, India</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
