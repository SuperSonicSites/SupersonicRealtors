export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <aside className="h-16 border-b bg-white flex items-center px-6">
        <div className="font-semibold">Supersonic Realtor</div>
      </aside>
      <main className="max-w-6xl mx-auto px-6 py-8">{children}</main>
    </div>
  );
}
