import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  // In a real app, fetch offers + analytics here with server components
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <Link href="/submit-offer" className="rounded bg-black text-white px-3 py-2 text-sm">New Offer</Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded border p-4">
          <div className="text-sm text-gray-500">Accepted % of List (avg)</div>
          <div className="text-2xl font-semibold">—</div>
        </div>
        <div className="rounded border p-4">
          <div className="text-sm text-gray-500">Offers Accepted (ZIP)</div>
          <div className="text-2xl font-semibold">—</div>
        </div>
        <div className="rounded border p-4">
          <div className="text-sm text-gray-500">Days on Market</div>
          <div className="text-2xl font-semibold">—</div>
        </div>
      </div>
      <div className="rounded border p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-medium">Your Offers</h2>
          <div className="flex gap-2">
            <button className="border px-3 py-1 rounded text-sm">Export CSV</button>
            <button className="border px-3 py-1 rounded text-sm">Export PDF</button>
          </div>
        </div>
        <div className="text-sm text-gray-500">No data yet. Submit your first offer.</div>
      </div>
    </div>
  );
}
