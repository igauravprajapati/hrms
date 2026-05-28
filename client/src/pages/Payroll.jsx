import { Download, Plus } from "lucide-react";
import { useMemo, useState } from "react";
import StatusPill from "../components/StatusPill";
import { attendance, employees, payroll } from "../data/demoData";
import { useAuth } from "../context/AuthContext";
import { canManagePayroll } from "../utils/access";
import { downloadTextFile } from "../utils/download";

const money = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

export default function Payroll() {
  const { role, user } = useAuth();
  const [selectedEmployee, setSelectedEmployee] = useState(employees[0]?.name || "");
  const [monthlySalary, setMonthlySalary] = useState(85000);
  const [payrollRows, setPayrollRows] = useState(payroll);
  const canProcessPayroll = ["manager", "hr", "admin"].includes(role);
  const visiblePayroll = canProcessPayroll || canManagePayroll(role) ? payrollRows : payrollRows.filter((item) => item.employee === user.name);
  const payrollPreview = useMemo(() => {
    const workingDays = 30;
    const records = attendance.filter((item) => item.employee === selectedEmployee);
    const presentDays = records.reduce((total, record) => total + (record.status === "Late" || record.status === "Present" ? 1 : record.status === "Half Day" ? 0.5 : 0), 0);
    const demoPresentDays = Math.max(presentDays, 24);
    const absentDays = Math.max(0, workingDays - demoPresentDays);
    const perDay = monthlySalary / workingDays;
    const deductions = Math.round(absentDays * perDay);
    return {
      workingDays,
      presentDays: demoPresentDays,
      absentDays,
      gross: monthlySalary,
      deductions,
      net: Math.max(0, Math.round(monthlySalary - deductions))
    };
  }, [monthlySalary, selectedEmployee]);

  function processPayroll() {
    const row = {
      id: crypto.randomUUID(),
      employee: selectedEmployee,
      month: new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" }),
      gross: payrollPreview.gross,
      deductions: payrollPreview.deductions,
      net: payrollPreview.net,
      status: "Processed"
    };
    setPayrollRows((current) => [row, ...current]);
  }

  function downloadPayslip(item) {
    downloadTextFile(
      `${item.employee.replaceAll(" ", "-")}-${item.month.replaceAll(" ", "-")}-payslip.txt`,
      `SYSDALDYN Consultancy Pvt. Ltd.\nSalary Slip\n\nEmployee: ${item.employee}\nMonth: ${item.month}\nGross Salary: ${money.format(item.gross)}\nDeductions: ${money.format(item.deductions)}\nNet Pay: ${money.format(item.net)}\nStatus: ${item.status}\n`
    );
  }

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-soft lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-ink">Payroll</h2>
          <p className="text-sm text-slate-500">Monthly salary slips, deductions, net pay, and processing status.</p>
        </div>
        {canProcessPayroll && (
          <button onClick={processPayroll} className="inline-flex items-center justify-center gap-2 rounded-lg bg-ocean px-4 py-2 text-sm font-semibold text-white">
            <Plus size={18} />
            Process Payroll
          </button>
        )}
      </section>

      {canProcessPayroll && (
        <section className="grid gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-soft lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h3 className="font-semibold text-ink">Attendance Based Salary Preview</h3>
            <p className="mt-1 text-sm leading-6 text-slate-500">Enter salary, select employee, and preview cutoffs before generating payroll.</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Employee</span>
                <select value={selectedEmployee} onChange={(event) => setSelectedEmployee(event.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2">
                  {employees.map((employee) => (
                    <option key={employee.id} value={employee.name}>{employee.name}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Monthly salary</span>
                <input type="number" value={monthlySalary} onChange={(event) => setMonthlySalary(Number(event.target.value))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" />
              </label>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Preview label="Working days" value={payrollPreview.workingDays} />
            <Preview label="Paid days" value={payrollPreview.presentDays} />
            <Preview label="Absent / cutoff days" value={payrollPreview.absentDays} />
            <Preview label="Gross salary" value={money.format(payrollPreview.gross)} />
            <Preview label="Attendance deduction" value={money.format(payrollPreview.deductions)} tone="rose" />
            <Preview label="Net payable" value={money.format(payrollPreview.net)} tone="mint" />
          </div>
        </section>
      )}

      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="text-xs uppercase text-slate-500">
              <tr>
                <th className="py-3">Employee</th>
                <th>Month</th>
                <th>Gross</th>
                <th>Deductions</th>
                <th>Net Pay</th>
                <th>Status</th>
                <th>Slip</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visiblePayroll.map((item) => (
                <tr key={item.id}>
                  <td className="py-3 font-medium text-ink">{item.employee}</td>
                  <td>{item.month}</td>
                  <td>{money.format(item.gross)}</td>
                  <td>{money.format(item.deductions)}</td>
                  <td className="font-semibold text-ink">{money.format(item.net)}</td>
                  <td><StatusPill>{item.status}</StatusPill></td>
                  <td>
                    <button onClick={() => downloadPayslip(item)} className="rounded-lg border border-slate-200 p-2 text-slate-600" aria-label="Download payslip">
                      <Download size={17} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function Preview({ label, value, tone = "ink" }) {
  const color = tone === "mint" ? "text-mint" : tone === "rose" ? "text-rose" : "text-ink";
  return (
    <div className="rounded-lg bg-slate-50 p-4">
      <p className="text-sm text-slate-500">{label}</p>
      <p className={`mt-2 text-xl font-semibold ${color}`}>{value}</p>
    </div>
  );
}
