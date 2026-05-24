"use client";

import { useState, useEffect, useCallback } from "react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { StatsCards } from "@/components/stats/stats-cards";
import { RecentActivity } from "@/components/stats/recent-activity";
import { Skeleton } from "@/components/ui/skeleton";
import { getStatsWithRedemptions } from "@/actions/stats";
import type { PromoStats, PromoRedemption } from "@/types";

export default function StatsPage() {
  const t = useTranslations("stats");
  const [stats, setStats] = useState<PromoStats | null>(null);
  const [recentRedemptions, setRecentRedemptions] = useState<PromoRedemption[]>(
    []
  );
  const [loading, setLoading] = useState(true);

  const loadStats = useCallback(async () => {
    try {
      const data = await getStatsWithRedemptions();
      setStats(data.stats);
      setRecentRedemptions(data.recentRedemptions);
    } catch {
      toast.error("Failed to load stats");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-24 w-full rounded-xl" />
          ))}
        </div>
        <Skeleton className="h-64 w-full rounded-xl" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">{t("title")}</h1>
        <p className="text-sm text-muted-foreground mt-1">{t("subtitle")}</p>
      </div>
      {stats && <StatsCards stats={stats} />}
      <RecentActivity redemptions={recentRedemptions} />
    </div>
  );
}
