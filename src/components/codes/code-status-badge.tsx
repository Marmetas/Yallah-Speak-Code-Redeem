"use client";

import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import type { PromoCode } from "@/types";

export function CodeStatusBadge({ code }: { code: PromoCode }) {
  const t = useTranslations("common");

  if (!code.is_active) {
    return (
      <Badge variant="secondary" className="bg-muted text-muted-foreground">
        {t("inactive")}
      </Badge>
    );
  }

  if (code.expires_at && new Date(code.expires_at) < new Date()) {
    return (
      <Badge variant="destructive">
        {t("expired")}
      </Badge>
    );
  }

  if (code.max_uses !== null && code.times_used >= code.max_uses) {
    return (
      <Badge className="bg-warning text-white">
        {t("exhausted")}
      </Badge>
    );
  }

  return (
    <Badge className="bg-success text-white">
      {t("active")}
    </Badge>
  );
}
