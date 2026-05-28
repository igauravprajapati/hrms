import { Laptop, Plus } from "lucide-react";
import { useState } from "react";
import StatusPill from "../components/StatusPill";
import { assets } from "../data/demoData";
import { useAuth } from "../context/AuthContext";
import { canManagePayroll } from "../utils/access";

export default function Assets() {
  const { role, user } = useAuth();
  const [assetRows, setAssetRows] = useState(assets);
  const visibleAssets = canManagePayroll(role) ? assetRows : assetRows.filter((asset) => asset.employee === user.name);

  function assignAsset() {
    const name = window.prompt("Asset name", "Lenovo ThinkPad");
    if (!name) return;
    const employee = window.prompt("Assign to employee", "Ashis Kumar") || "Unassigned";
    setAssetRows((current) => [
      {
        id: crypto.randomUUID(),
        employee,
        name,
        category: "Laptop",
        serial: `SYD-${Math.floor(Math.random() * 9000) + 1000}`,
        status: employee === "Unassigned" ? "Available" : "Assigned"
      },
      ...current
    ]);
  }

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-soft lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-ink">Assets</h2>
          <p className="text-sm text-slate-500">Assigned devices, software, ID cards, and return status.</p>
        </div>
        {canManagePayroll(role) && (
          <button onClick={assignAsset} className="inline-flex items-center justify-center gap-2 rounded-lg bg-ocean px-4 py-2 text-sm font-semibold text-white">
            <Plus size={18} />
            Assign Asset
          </button>
        )}
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visibleAssets.map((asset) => (
          <article key={asset.id} className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
            <div className="flex items-start justify-between gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-lg bg-mint/10 text-mint">
                <Laptop size={22} />
              </span>
              <StatusPill>{asset.status}</StatusPill>
            </div>
            <h3 className="mt-4 font-semibold text-ink">{asset.name}</h3>
            <p className="mt-1 text-sm text-slate-600">{asset.category} · {asset.serial}</p>
            <p className="mt-3 text-sm text-slate-500">Assigned to {asset.employee}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
