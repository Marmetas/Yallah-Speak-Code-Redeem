"use client";

import { useTranslations } from "next-intl";
import { Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { PromoCode } from "@/types";

function StatusBadge({
  label,
  info,
  className,
}: {
  label: string;
  info: string;
  className: string;
}) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Badge className={`${className} gap-1 cursor-default`}>
            {label}
            <Info className="h-3 w-3 opacity-70" />
          </Badge>
        </TooltipTrigger>
        <TooltipContent>
          <p>{info}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

export function CodeStatusBadge({ code }: { code: PromoCode }) {
  const t = useTranslations("status");

  if (!code.is_active) {
    return (
      <StatusBadge
        label={t("inactive")}
        info={t("inactiveInfo")}
        className="bg-muted text-muted-foreground"
      />
    );
  }

  if (code.expires_at && new Date(code.expires_at) < new Date()) {
    return (
      <StatusBadge
        label={t("expired")}
        info={t("expiredInfo")}
        className="bg-destructive text-white"
      />
    );
  }

  if (code.max_uses !== null && code.times_used >= code.max_uses) {
    return (
      <StatusBadge
        label={t("exhausted")}
        info={t("exhaustedInfo")}
        className="bg-warning text-white"
      />
    );
  }

  if (code.times_used > 0) {
    return (
      <StatusBadge
        label={t("redeemed")}
        info={t("redeemedInfo")}
        className="bg-blue-500 text-white"
      />
    );
  }

  return (
    <StatusBadge
      label={t("created")}
      info={t("createdInfo")}
      className="bg-success text-white"
    />
  );
}
