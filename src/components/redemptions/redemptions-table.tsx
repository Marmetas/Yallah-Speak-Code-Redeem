"use client";

import { useState, useEffect, useCallback } from "react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { getRedemptions } from "@/actions/redemptions";
import type { PromoRedemption } from "@/types";

export function RedemptionsTable() {
  const t = useTranslations("redemptions");
  const tCommon = useTranslations("common");
  const [redemptions, setRedemptions] = useState<PromoRedemption[]>([]);
  const [loading, setLoading] = useState(true);

  const loadRedemptions = useCallback(async () => {
    try {
      const data = await getRedemptions();
      setRedemptions(data);
    } catch {
      toast.error("Failed to load redemptions");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadRedemptions();
  }, [loadRedemptions]);

  function formatDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString("de-DE", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  if (loading) {
    return (
      <div className="space-y-3">
        {[...Array(5)].map((_, i) => (
          <Skeleton key={i} className="h-12 w-full" />
        ))}
      </div>
    );
  }

  if (redemptions.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">{t("empty")}</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border bg-card shadow-sm">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{t("table.code")}</TableHead>
            <TableHead>{t("table.influencer")}</TableHead>
            <TableHead>{t("table.user")}</TableHead>
            <TableHead>{t("table.redeemedAt")}</TableHead>
            <TableHead>{t("table.duration")}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {redemptions.map((r) => (
            <TableRow key={r.id}>
              <TableCell className="font-mono text-sm font-medium">
                {r.promo_codes?.code || "—"}
              </TableCell>
              <TableCell className="font-medium">
                {r.promo_codes?.influencer_name || "—"}
              </TableCell>
              <TableCell className="text-muted-foreground text-sm">
                {r.user_email || r.user_id}
              </TableCell>
              <TableCell className="text-muted-foreground">
                {formatDate(r.redeemed_at)}
              </TableCell>
              <TableCell>
                {r.duration_days} {tCommon("days")}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
