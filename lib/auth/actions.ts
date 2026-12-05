"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const signInSchema = z.object({
  email: z.email().max(254),
  password: z.string().min(8).max(128),
});

export async function signIn(formData: FormData) {
  const parsed = signInSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    redirect("/admin/sign-in?error=invalid");
  }

  try {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.signInWithPassword(parsed.data);

    if (error) {
      redirect("/admin/sign-in?error=credentials");
    }
  } catch {
    redirect("/admin/sign-in?error=configuration");
  }

  redirect("/admin");
}

export async function signOut() {
  try {
    const supabase = await createSupabaseServerClient();
    await supabase.auth.signOut();
  } catch {
    // Always clear the browser-facing admin navigation when configuration is missing.
  }
  redirect("/admin/sign-in");
}
