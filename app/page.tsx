export default function Home() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">Welcome to offer-lens</h1>
      <p className="text-gray-600 max-w-2xl">
        Agent-only real estate offer management. Sign in to submit offers, track outcomes, and see market intelligence across anonymized data.
      </p>
      <div className="flex gap-4">
        <a href="/login" className="rounded bg-black px-4 py-2 text-white">Login</a>
        <a href="/dashboard" className="rounded border px-4 py-2">Go to Dashboard</a>
        <a href="/submit-offer" className="rounded border px-4 py-2">Submit Offer</a>
      </div>
    </div>
  );
}
