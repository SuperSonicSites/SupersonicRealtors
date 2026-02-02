"use client";

import { useActionState, useEffect } from "react";
import { sendMagicLink } from "@/lib/actions";

const initialState = { ok: false, message: "" };

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(sendMagicLink, initialState);

  useEffect(() => {
    if (state.message) {
      // No toast lib wired here yet; could integrate Sonner later.
      console.log(state.message);
    }
  }, [state]);

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="max-w-md w-full p-8 bg-white rounded-lg shadow-sm border border-slate-200">
        <h1 className="text-2xl font-semibold mb-2">Supersonic Realtor</h1>
        <p className="text-slate-600 mb-6">Login with your email to continue.</p>
        <form className="space-y-4" action={formAction}>
          <input
            type="email"
            name="email"
            placeholder="you@brokerage.com"
            required
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1d508e]"
          />
          <button
            type="submit"
            disabled={pending}
            className="w-full bg-[#1d508e] text-white rounded-md py-2 disabled:opacity-70"
          >
            {pending ? "Sending..." : "Send magic link"}
          </button>
          {state.message ? (
            <p className="text-sm text-slate-600" role="status">
              {state.message}
            </p>
          ) : null}
        </form>
      </div>
    </main>
  );
}
