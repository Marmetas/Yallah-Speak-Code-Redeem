"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { getAuthenticatedAdmin } from "./auth-guard";
import type { PromoRedemption } from "@/types";

export async function getRedemptions(): Promise<PromoRedemption[]> {
  await getAuthenticatedAdmin();
  const supabase = createAdminClient();

  const { data, error } = await supabase
    .from("promo_redemptions")
    .select("*, promo_codes(code, influencer_name)")
    .order("redeemed_at", { ascending: false });

  if (error) throw new Error(error.message);

  const redemptions = data ?? [];

  const userIds = [...new Set(redemptions.map((r) => r.user_id))];
  const userEmails: Record<string, string> = {};

  for (const userId of userIds) {
    try {
      const { data: userData } = await supabase.auth.admin.getUserById(userId);
      if (userData?.user?.email) {
        userEmails[userId] = userData.user.email;
      }
    } catch {
      // User might have been deleted
    }
  }

  return redemptions.map((r) => ({
    ...r,
    user_email: userEmails[r.user_id] || r.user_id,
  }));
}
