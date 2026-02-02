import { redirect } from "next/navigation";
import { createServerSupabase } from "@/lib/supabase";
import { setAdminRole } from "@/lib/actions";

export default async function AuthCallbackPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const code = typeof params.code === "string" ? params.code : undefined;
  const next = typeof params.redirect === "string" ? params.redirect : "/dashboard";

  if (!code) {
    return redirect("/login?error=missing_code");
  }

  const supabase = createServerSupabase();
  const { error, data } = await supabase.auth.exchangeCodeForSession(code);

  if (error) {
    return redirect(`/login?error=${encodeURIComponent(error.message)}`);
  }

  const user = data.user;
  const adminEmail = process.env.ADMIN_BOOTSTRAP_EMAIL;
  if (adminEmail && user?.email?.toLowerCase() === adminEmail.toLowerCase()) {
    await setAdminRole(user.id);
  }

  return redirect(next || "/dashboard");
}
