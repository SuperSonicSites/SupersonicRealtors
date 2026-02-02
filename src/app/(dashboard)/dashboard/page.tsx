export default function DashboardPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Your Campaigns</h1>
        <a
          href="/dashboard/new"
          className="bg-[#1d508e] text-white px-4 py-2 rounded-md"
        >
          New Request
        </a>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="bg-white p-4 rounded-lg shadow-sm">No listings yet.</div>
      </div>
    </div>
  );
}
