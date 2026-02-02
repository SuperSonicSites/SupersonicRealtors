"use client";

import { FormEvent, useState, useTransition } from "react";
import { saveOnboarding } from "@/lib/actions";
import { createBrowserSupabase } from "@/lib/supabase";

const bucket = process.env.NEXT_PUBLIC_SUPABASE_BUCKET || "supersonicrealtors";

export default function OnboardingPage() {
  const [logoPath, setLogoPath] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [pending, startTransition] = useTransition();

  async function uploadLogo(file: File) {
    const supabase = createBrowserSupabase();
    const ext = file.name.split(".").pop();
    const filePath = `logos/${crypto.randomUUID()}.${ext}`;
    const { error } = await supabase.storage
      .from(bucket)
      .upload(filePath, file, { cacheControl: "3600", upsert: false });
    if (error) throw error;
    return filePath;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    startTransition(async () => {
      const result = await saveOnboarding({
        full_name: form.get("full_name") as string,
        brokerage_name: form.get("brokerage_name") as string,
        brokerage_logo_path: logoPath,
      });
      if (result && "ok" in result && result.ok) {
        setMessage("Profile saved.");
      } else {
        setMessage("Unable to save profile.");
      }
    });
  }

  async function onLogoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const path = await uploadLogo(file);
      setLogoPath(path);
      setMessage("Logo uploaded.");
    } catch (err: any) {
      setMessage(err.message || "Upload failed");
    }
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="max-w-3xl mx-auto py-12 px-4">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
          <h1 className="text-2xl font-semibold mb-2">Welcome to Supersonic Realtor</h1>
          <p className="text-slate-600 mb-8">Tell us about you and your brokerage to brand your reports.</p>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Full name</label>
              <input
                name="full_name"
                required
                className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1d508e]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Brokerage name</label>
              <input
                name="brokerage_name"
                required
                className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1d508e]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Brokerage logo</label>
              <input type="file" accept="image/*" onChange={onLogoChange} />
              {logoPath ? <p className="text-xs text-slate-600 mt-1">Uploaded: {logoPath}</p> : null}
            </div>
            <button
              type="submit"
              disabled={pending}
              className="bg-[#1d508e] text-white px-4 py-2 rounded-md disabled:opacity-70"
            >
              {pending ? "Saving..." : "Save and continue"}
            </button>
            {message ? <p className="text-sm text-slate-700" role="status">{message}</p> : null}
          </form>
        </div>
      </div>
    </main>
  );
}
