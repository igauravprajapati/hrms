import {
  ArrowRight,
  BadgeIndianRupee,
  BellRing,
  Building2,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  LogIn,
  ShieldCheck,
  Sparkles,
  UserPlus,
  Users
} from "lucide-react";
import { useRef, useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Auth() {
  const formRef = useRef(null);
  const [mode, setMode] = useState("signup");
  const [signupType, setSignupType] = useState("company");
  const [form, setForm] = useState({
    companyName: "SYSDALDYN Consultancy Pvt. Ltd.",
    companySlug: "systeldian-internal",
    industry: "IT Services",
    name: "SYSDALDYN Admin",
    email: "hr@systeldian.in",
    password: "Password@123",
    employeeCode: "SYD-001",
    department: "Administration",
    position: "Company Admin"
  });
  const { login, registerCompany, registerEmployee, loading } = useAuth();

  function update(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function submit(event) {
    event.preventDefault();
    if (mode === "login") {
      await login({ email: form.email, password: form.password });
      return;
    }

    if (signupType === "company") {
      await registerCompany(form);
      return;
    }

    await registerEmployee(form);
  }

  function scrollToForm(nextMode = "signup") {
    setMode(nextMode);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return (
    <main className="min-h-screen bg-cloud">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-6">
          <div>
            <p className="text-lg font-bold text-ink">SYSDALDYN HRMS</p>
            <p className="text-xs text-slate-500">by SYSDALDYN Consultancy Pvt. Ltd.</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => scrollToForm("login")} className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700">
              Login
            </button>
            <button onClick={() => scrollToForm("signup")} className="hidden rounded-lg bg-ocean px-4 py-2 text-sm font-semibold text-white sm:block">
              Start Trial
            </button>
          </div>
        </div>
      </header>

      <section className="mx-auto grid min-h-[calc(100vh-65px)] max-w-7xl items-center gap-10 px-4 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-6">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-ocean/10 px-3 py-1 text-sm font-semibold text-ocean">
            <Sparkles size={16} />
            7-day free trial for new companies
          </div>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-normal text-ink sm:text-6xl">One HRMS for attendance, leaves, payroll, assets, and documents.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            SYSDALDYN HRMS helps companies run daily people operations from a single secure workspace. Existing SYSDALDYN employees can log in directly, while new companies can register and explore the full system for seven days.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button onClick={() => scrollToForm("signup")} className="inline-flex items-center justify-center gap-2 rounded-lg bg-ocean px-5 py-3 text-sm font-semibold text-white">
              Register for Trial
              <ArrowRight size={18} />
            </button>
            <button onClick={() => scrollToForm("login")} className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700">
              Employee Login
              <LogIn size={18} />
            </button>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {[
            [CalendarCheck, "Attendance", "Check-in, check-out, daily status, and attendance-based payroll."],
            [ClipboardCheck, "Leave Approval", "Employees apply leaves and managers approve or reject requests."],
            [BadgeIndianRupee, "Payroll", "Salary preview, deductions, net pay, and downloadable slips."],
            [FileText, "Documents", "Appointment letters, salary slips, policies, and appreciation letters."],
            [Users, "Onboarding", "Add employees, reporting managers, roles, departments, and skills."],
            [BellRing, "Notifications", "Joining, birthday, leave, payroll, and asset alerts."]
          ].map(([Icon, title, copy]) => (
            <article key={title} className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
              <Icon className="text-ocean" size={24} />
              <h3 className="mt-4 font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 lg:grid-cols-3 lg:px-6">
          {[
            ["Trial", "Free for 7 days", "Full HRMS access for evaluation."],
            ["Pro", "Growing teams", "Attendance, leave, assets, payroll, and documents."],
            ["Pro Max", "Large operations", "Higher employee limits, advanced reporting, and priority support."]
          ].map(([plan, title, copy]) => (
            <article key={plan} className="rounded-lg border border-slate-200 p-5">
              <CheckCircle2 className="text-mint" size={24} />
              <h3 className="mt-4 text-lg font-semibold text-ink">{plan}</h3>
              <p className="mt-1 font-medium text-ocean">{title}</p>
              <p className="mt-3 text-sm leading-6 text-slate-600">{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section ref={formRef} className="mx-auto grid max-w-7xl gap-10 px-4 py-12 lg:grid-cols-[0.9fr_1.1fr] lg:px-6">
        <div>
          <h2 className="text-3xl font-bold text-ink">Access your HRMS workspace</h2>
          <p className="mt-4 text-slate-600">
            SYSDALDYN team members can log in with their assigned email and password. New companies can register here to start the seven-day product trial.
          </p>
          <div className="mt-6 rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
            <p className="font-semibold text-ink">Demo SYSDALDYN logins</p>
            <p className="mt-2 text-sm text-slate-600">Use `gaurav@systeldian.in`, `asis@systeldian.in`, `hr@systeldian.in`, `manager@systeldian.in`, or `admin@systeldian.in` with `Password@123`.</p>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <form onSubmit={submit} className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-soft">
            <div className="flex rounded-lg bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setMode("signup")}
                className={`flex-1 rounded-md px-3 py-2 text-sm font-semibold ${mode === "signup" ? "bg-white text-ink shadow-sm" : "text-slate-500"}`}
              >
                Sign Up
              </button>
              <button
                type="button"
                onClick={() => setMode("login")}
                className={`flex-1 rounded-md px-3 py-2 text-sm font-semibold ${mode === "login" ? "bg-white text-ink shadow-sm" : "text-slate-500"}`}
              >
                Login
              </button>
            </div>

            {mode === "signup" && (
              <div className="mt-5 flex rounded-lg border border-slate-200 p-1">
                <button
                  type="button"
                  onClick={() => setSignupType("company")}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-semibold ${signupType === "company" ? "bg-ocean text-white" : "text-slate-600"}`}
                >
                  <Building2 size={16} />
                  Company
                </button>
                <button
                  type="button"
                  onClick={() => setSignupType("employee")}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-semibold ${signupType === "employee" ? "bg-ocean text-white" : "text-slate-600"}`}
                >
                  <UserPlus size={16} />
                  Employee
                </button>
              </div>
            )}

            <div className="mt-6 space-y-4">
              {mode === "signup" && signupType === "company" && (
                <>
                  <Input label="Company name" value={form.companyName} onChange={(value) => update("companyName", value)} />
                  <Input label="Industry" value={form.industry} onChange={(value) => update("industry", value)} />
                </>
              )}
              {mode === "signup" && signupType === "employee" && (
                <>
                  <Input label="Company workspace slug" value={form.companySlug} onChange={(value) => update("companySlug", value)} />
                  <Input label="Employee code" value={form.employeeCode} onChange={(value) => update("employeeCode", value)} />
                </>
              )}
              {mode === "signup" && (
                <>
                  <Input label="Full name" value={form.name} onChange={(value) => update("name", value)} />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input label="Department" value={form.department} onChange={(value) => update("department", value)} />
                    <Input label="Position" value={form.position} onChange={(value) => update("position", value)} />
                  </div>
                </>
              )}
              <Input label="Email" type="email" value={form.email} onChange={(value) => update("email", value)} />
              <Input label="Password" type="password" value={form.password} onChange={(value) => update("password", value)} />
            </div>

            <button type="submit" disabled={loading} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-ocean px-4 py-3 text-sm font-semibold text-white disabled:opacity-60">
              {mode === "login" ? <LogIn size={18} /> : <UserPlus size={18} />}
              {loading ? "Please wait..." : mode === "login" ? "Login" : "Start Free Trial"}
            </button>
            <p className="mt-4 text-center text-xs leading-5 text-slate-500">
              Company signup creates an admin workspace with full access for 7 days. Employees log in with the role assigned in the HRMS.
            </p>
          </form>
        </div>
      </section>

      <footer className="bg-ink text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-3 lg:px-6">
          <div>
            <p className="text-lg font-bold">SYSDALDYN Consultancy Pvt. Ltd.</p>
            <p className="mt-3 text-sm leading-6 text-slate-300">A consultancy-led HRMS platform for modern attendance, payroll, leave, document, asset, and workforce management.</p>
          </div>
          <div>
            <p className="font-semibold">Contact</p>
            <p className="mt-3 text-sm text-slate-300">Email: contact@sysdaldyn.com</p>
            <p className="mt-2 text-sm text-slate-300">Phone: +91 98765 43210</p>
          </div>
          <div>
            <p className="font-semibold">Office</p>
            <p className="mt-3 text-sm leading-6 text-slate-300">SYSDALDYN Consultancy Pvt. Ltd.<br />Noida, Uttar Pradesh, India</p>
          </div>
        </div>
      </footer>
    </main>
  );
}

function Input({ label, type = "text", value, onChange }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <input
        required
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-ocean focus:ring-2 focus:ring-ocean/15"
      />
    </label>
  );
}
