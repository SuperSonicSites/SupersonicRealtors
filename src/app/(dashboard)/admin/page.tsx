export default function AdminPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Admin Board</h1>
      <div className="grid gap-4 md:grid-cols-4">
        {['New Request','Processing','Live','Report Ready'].map((col) => (
          <div key={col} className="bg-slate-100/50 p-3 rounded-lg min-h-[200px]">
            <div className="font-medium mb-2">{col}</div>
            <div className="bg-white p-2 rounded shadow-sm">No cards yet.</div>
          </div>
        ))}
      </div>
    </div>
  );
}
