import Link from "next/link";

export default async function OfferDetailsPage({ params }: { params: { id: string } }) {
  // Fetch the offer by params.id
  return (
    <div className="space-y-6">
      <Link href="/dashboard" className="text-sm underline">← Back to dashboard</Link>
      <h1 className="text-2xl font-semibold">Offer Details</h1>
      <div className="rounded border p-4 space-y-2">
        <div className="text-sm text-gray-500">Offer ID</div>
        <div className="font-mono">{params.id}</div>
        <div className="text-sm text-gray-500">Status</div>
        <div>—</div>
      </div>
    </div>
  );
}
