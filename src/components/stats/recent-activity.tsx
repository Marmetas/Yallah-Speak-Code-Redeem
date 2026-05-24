"use client";

import { useTranslations } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { PromoRedemption } from "@/types";

export function RecentActivity({
  redemptions,
}: {
  redemptions: PromoRedemption[];
}) {
  const t = useTranslations("stats");
  const tCommon = useTranslations("common");

  function timeAgo(dateStr: string) {
    const diff = Date.now() - new Date(dateStr).getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return "just now";
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{t("recentActivity")}</CardTitle>
      </CardHeader>
      <CardContent>
        {redemptions.length === 0 ? (
          <p className="text-sm text-muted-foreground">{t("noActivity")}</p>
        ) : (
          <div className="space-y-4">
            {redemptions.map((r) => (
              <div
                key={r.id}
                className="flex items-center justify-between text-sm"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="h-2 w-2 rounded-full bg-success shrink-0" />
                  <div className="min-w-0">
                    <span className="text-muted-foreground truncate block">
                      {r.user_email || r.user_id}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {t("redeemed")}{" "}
                      <span className="font-mono font-medium text-foreground">
                        {r.promo_codes?.code}
                      </span>
                      {" — "}
                      {r.duration_days} {tCommon("days")}
                    </span>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground shrink-0 ml-4">
                  {timeAgo(r.redeemed_at)}
                </span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
