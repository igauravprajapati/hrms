import { Mail, MapPin, Plus, UserRound } from "lucide-react";
import { useState } from "react";
import StatusPill from "../components/StatusPill";
import { employees } from "../data/demoData";
import { useAuth } from "../context/AuthContext";
import { canManagePeople } from "../utils/access";

export default function Employees() {
  const { role, user } = useAuth();
  const [employeeRows, setEmployeeRows] = useState(employees);
  const visibleEmployees = canManagePeople(role) ? employeeRows : employeeRows.filter((employee) => employee.name === user.name);

  function addEmployee() {
    const name = window.prompt("Employee name", "New Employee");
    if (!name) return;
    const position = window.prompt("Position", "Software Engineer") || "Team Member";
    setEmployeeRows((current) => [
      {
        id: crypto.randomUUID(),
        employeeCode: `SYD-${current.length + 101}`,
        name,
        email: `${name.toLowerCase().replaceAll(" ", ".")}@sysdaldyn.com`,
        department: "Engineering",
        position,
        status: "Probation",
        manager: user.name,
        joiningDate: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
        birthday: "Not set",
        location: "Noida",
        skills: ["Onboarding"]
      },
      ...current
    ]);
  }

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-soft lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-ink">Employee Directory</h2>
          <p className="text-sm text-slate-500">Profiles, reporting lines, skills, and onboarding details.</p>
        </div>
        {canManagePeople(role) && (
          <button onClick={addEmployee} className="inline-flex items-center justify-center gap-2 rounded-lg bg-ocean px-4 py-2 text-sm font-semibold text-white">
            <Plus size={18} />
            Add Employee
          </button>
        )}
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visibleEmployees.map((employee) => (
          <article key={employee.id} className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-ocean/10 text-ocean">
                  <UserRound size={22} />
                </span>
                <div>
                  <h3 className="font-semibold text-ink">{employee.name}</h3>
                  <p className="text-sm text-slate-500">{employee.employeeCode}</p>
                </div>
              </div>
              <StatusPill>{employee.status}</StatusPill>
            </div>
            <div className="mt-4 space-y-2 text-sm text-slate-600">
              <p className="font-medium text-ink">{employee.position}</p>
              <p>{employee.department} · Manager: {employee.manager}</p>
              <p className="flex items-center gap-2"><Mail size={16} /> {employee.email}</p>
              <p className="flex items-center gap-2"><MapPin size={16} /> {employee.location}</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {employee.skills.map((skill) => (
                <span key={skill} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">{skill}</span>
              ))}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
