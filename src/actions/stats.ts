"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { getAuthenticatedAdmin } from "./auth-guard";
import type { PromoStats, PromoRedemption } from "@/types";

export async function getStats(): Promise<PromoStats> {
  await getAuthenticatedAdmin();
  const supabase = createAdminClient();

  const { data: codes } = await supabase
    .from("promo_codes")
    .select("is_active, expires_at");

  const now = new Date();
  const allCodes = codes ?? [];

  return {
    totalCodes: allCodes.length,
    totalRedemptions: 0,
    activeCodes: allCodes.filter((c) => c.is_active).length,
    expiredCodes: allCodes.filter(
      (c) => c.expires_at && new Date(c.expires_at) < now
    ).length,
  };
}

export async function getStatsWithRedemptions(): Promise<{
  stats: PromoStats;
  recentRedemptions: PromoRedemption[];
}> {
  await getAuthenticatedAdmin();
  const supabase = createAdminClient();

  const [codesRes, redemptionsCountRes, recentRes] = await Promise.all([
    supabase.from("promo_codes").select("is_active, expires_at"),
    supabase.from("promo_redemptions").select("id", { count: "exact", head: true }),
    supabase
      .from("promo_redemptions")
      .select("*, promo_codes(code, influencer_name)")
      .order("redeemed_at", { ascending: false })
      .limit(10),
  ]);

  const now = new Date();
  const allCodes = codesRes.data ?? [];
  const recentRedemptions = recentRes.data ?? [];

  const userIds = [...new Set(recentRedemptions.map((r) => r.user_id))];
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

  return {
    stats: {
      totalCodes: allCodes.length,
      totalRedemptions: redemptionsCountRes.count ?? 0,
      activeCodes: allCodes.filter((c) => c.is_active).length,
      expiredCodes: allCodes.filter(
        (c) => c.expires_at && new Date(c.expires_at) < now
      ).length,
    },
    recentRedemptions: recentRedemptions.map((r) => ({
      ...r,
      user_email: userEmails[r.user_id] || r.user_id,
    })),
  };
}
