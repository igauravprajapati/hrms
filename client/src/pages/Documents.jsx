import { FileDown, FileText, Plus } from "lucide-react";
import { useState } from "react";
import { documents } from "../data/demoData";
import { useAuth } from "../context/AuthContext";
import { canManagePayroll } from "../utils/access";
import { downloadTextFile } from "../utils/download";

export default function Documents() {
  const { role, user } = useAuth();
  const [documentRows, setDocumentRows] = useState(documents);
  const visibleDocuments = canManagePayroll(role) ? documentRows : documentRows.filter((document) => document.employee === user.name);

  function uploadDocument() {
    const title = window.prompt("Document title", "Designation Letter");
    if (!title) return;
    const employee = window.prompt("Employee name", user.name) || user.name;
    setDocumentRows((current) => [
      {
        id: crypto.randomUUID(),
        employee,
        title,
        type: "Uploaded",
        date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
      },
      ...current
    ]);
  }

  function downloadDocument(document) {
    downloadTextFile(
      `${document.title.replaceAll(" ", "-")}.txt`,
      `SYSDALDYN Consultancy Pvt. Ltd.\n\nDocument: ${document.title}\nType: ${document.type}\nEmployee: ${document.employee}\nDate: ${document.date}\n\nThis generated file confirms the HRMS download flow is working.`
    );
  }

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-soft lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-ink">Documents</h2>
          <p className="text-sm text-slate-500">Appointment letters, designation letters, salary slips, appreciation letters, and policies.</p>
        </div>
        {canManagePayroll(role) && (
          <button onClick={uploadDocument} className="inline-flex items-center justify-center gap-2 rounded-lg bg-ocean px-4 py-2 text-sm font-semibold text-white">
            <Plus size={18} />
            Upload Document
          </button>
        )}
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visibleDocuments.map((document) => (
          <article key={document.id} className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
            <div className="flex items-start justify-between">
              <span className="grid h-11 w-11 place-items-center rounded-lg bg-amber/20 text-amber">
                <FileText size={22} />
              </span>
              <button onClick={() => downloadDocument(document)} className="rounded-lg border border-slate-200 p-2 text-slate-600" aria-label="Download document">
                <FileDown size={17} />
              </button>
            </div>
            <h3 className="mt-4 font-semibold text-ink">{document.title}</h3>
            <p className="mt-1 text-sm text-slate-600">{document.type}</p>
            <p className="mt-3 text-sm text-slate-500">{document.employee} · {document.date}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
