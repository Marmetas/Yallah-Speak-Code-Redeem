"use server";

import { createClient } from "@/lib/supabase/server";
import { getAuthenticatedAdmin } from "./auth-guard";

export async function changePassword(
  currentPassword: string,
  newPassword: string
): Promise<{ success: boolean; error?: string }> {
  const user = await getAuthenticatedAdmin();
  const supabase = await createClient();

  const { error: signInError } = await supabase.auth.signInWithPassword({
    email: user.email as string,
    password: currentPassword,
  });

  if (signInError) {
    return { success: false, error: "currentPasswordInvalid" };
  }

  const { error: updateError } = await supabase.auth.updateUser({
    password: newPassword,
  });

  if (updateError) {
    return { success: false, error: "passwordError" };
  }

  return { success: true };
}
