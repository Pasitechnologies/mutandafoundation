import "server-only";

import { createSupabaseServerClient } from "@/lib/supabase/server";

export type StaffRole = "admin" | "editor";

export type StaffSession = {
  userId: string;
  email: string | null;
  role: StaffRole;
  displayName: string | null;
};

export async function getStaffSession(): Promise<StaffSession | null> {
  try {
    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return null;
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("role, display_name")
      .eq("id", user.id)
      .single();

    if (!profile || (profile.role !== "admin" && profile.role !== "editor")) {
      return null;
    }

    return {
      userId: user.id,
      email: user.email ?? null,
      role: profile.role,
      displayName: profile.display_name,
    };
  } catch {
    return null;
  }
}
