import { BriefcaseBusiness, CalendarDays, ClipboardCheck, IndianRupee, UserPlus, Users } from "lucide-react";
import StatCard from "../components/StatCard";
import StatusPill from "../components/StatusPill";
import { attendance, employees, leaveRequests, payroll } from "../data/demoData";
import { useAuth } from "../context/AuthContext";
import { canManagePeople, canManagePayroll } from "../utils/access";

export default function Dashboard() {
  const { role, user } = useAuth();
  const pendingLeaves = leaveRequests.filter((leave) => leave.status === "Pending");
  const visiblePayroll = canManagePayroll(role) ? payroll : payroll.filter((item) => item.employee === user.name);

  return (
    <div className="space-y-6">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Users} label="Employees" value={canManagePeople(role) ? employees.length : "My profile"} tone="ocean" />
        <StatCard icon={ClipboardCheck} label="Pending Leaves" value={canManagePeople(role) ? pendingLeaves.length : "1"} tone="amber" />
        <StatCard icon={CalendarDays} label="Today Attendance" value={`${attendance.length} marked`} tone="mint" />
        <StatCard icon={IndianRupee} label="Payroll" value={visiblePayroll.length ? visiblePayroll[0].status : "Ready"} tone="rose" />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-ink">Work Queue</h2>
              <p className="text-sm text-slate-500">Priority actions based on your authenticated role.</p>
            </div>
            {canManagePeople(role) && (
              <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-ocean px-4 py-2 text-sm font-semibold text-white">
                <UserPlus size={18} />
                Onboard Employee
              </button>
            )}
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="text-xs uppercase text-slate-500">
                <tr>
                  <th className="py-3">Task</th>
                  <th>Owner</th>
                  <th>Due</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-3 font-medium text-ink">Review leave request</td>
                  <td>Nisha Rao</td>
                  <td>Today</td>
                  <td><StatusPill>Pending</StatusPill></td>
                </tr>
                <tr>
                  <td className="py-3 font-medium text-ink">Publish May salary slips</td>
                  <td>Riya Sharma</td>
                  <td>28 May</td>
                  <td><StatusPill>Processed</StatusPill></td>
                </tr>
                <tr>
                  <td className="py-3 font-medium text-ink">Complete onboarding details</td>
                  <td>Ashis Kumar</td>
                  <td>30 May</td>
                  <td><StatusPill>Probation</StatusPill></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
          <h2 className="text-lg font-semibold text-ink">My Snapshot</h2>
          <div className="mt-5 space-y-4">
            <div className="rounded-lg bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Role</p>
              <p className="font-semibold text-ink">{user.position}</p>
            </div>
            <div className="rounded-lg bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Department</p>
              <p className="font-semibold text-ink">{user.department}</p>
            </div>
            <div className="rounded-lg bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Location</p>
              <p className="font-semibold text-ink">{user.location}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {[
          ["Leave emails", "Employee, manager, HR, and admin are included when leave is applied."],
          ["Birthday alerts", "Upcoming birthdays surface in the notification tray for planning wishes."],
          ["Document vault", "Appointment letters, designation letters, payslips, and appreciation letters stay attached to employee profiles."]
        ].map(([title, copy]) => (
          <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft" key={title}>
            <h3 className="font-semibold text-ink">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{copy}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
