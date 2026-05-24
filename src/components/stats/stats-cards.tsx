"use client";

import { useTranslations } from "next-intl";
import { TicketPercent, ArrowLeftRight, CheckCircle, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { PromoStats } from "@/types";

const statConfig = [
  { key: "totalCodes", icon: TicketPercent, color: "text-primary" },
  { key: "totalRedemptions", icon: ArrowLeftRight, color: "text-blue-600" },
  { key: "activeCodes", icon: CheckCircle, color: "text-success" },
  { key: "expiredCodes", icon: Clock, color: "text-destructive" },
] as const;

export function StatsCards({ stats }: { stats: PromoStats }) {
  const t = useTranslations("stats");

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {statConfig.map(({ key, icon: Icon, color }) => (
        <Card key={key} className="py-4">
          <CardContent className="flex items-center gap-4">
            <div className={`p-2 rounded-lg bg-muted ${color}`}>
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats[key]}</p>
              <p className="text-xs text-muted-foreground">{t(key)}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
