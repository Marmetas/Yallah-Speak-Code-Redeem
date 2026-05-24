"use server";

import { createClient } from "@/lib/supabase/server";
import { ADMIN_EMAILS } from "@/lib/constants";

export async function getAuthenticatedAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || !ADMIN_EMAILS.includes(user.email as typeof ADMIN_EMAILS[number])) {
    throw new Error("Unauthorized");
  }

  return user;
}
