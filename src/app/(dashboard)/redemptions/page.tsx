"use client";

import { useTranslations } from "next-intl";
import { RedemptionsTable } from "@/components/redemptions/redemptions-table";

export default function RedemptionsPage() {
  const t = useTranslations("redemptions");

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">{t("title")}</h1>
        <p className="text-sm text-muted-foreground mt-1">{t("subtitle")}</p>
      </div>
      <RedemptionsTable />
    </div>
  );
}
