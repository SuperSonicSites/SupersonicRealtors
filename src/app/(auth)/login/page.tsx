export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="max-w-md w-full p-8 bg-white rounded-lg shadow-sm">
        <h1 className="text-2xl font-semibold mb-2">Supersonic Realtor</h1>
        <p className="text-slate-600 mb-6">Login with your email to continue.</p>
        <form className="space-y-4">
          <input
            type="email"
            name="email"
            placeholder="you@brokerage.com"
            className="w-full border rounded-md px-3 py-2"
          />
          <button className="w-full bg-[#1d508e] text-white rounded-md py-2">
            Send magic link
          </button>
        </form>
      </div>
    </main>
  );
}
