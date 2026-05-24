"use client";

import { useState, useEffect, useCallback } from "react";
import { useTranslations } from "next-intl";
import { Copy, Check, MoreHorizontal } from "lucide-react";
import { toast } from "sonner";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { CodeStatusBadge } from "./code-status-badge";
import { CreateCodeDialog } from "./create-code-dialog";
import { getCodes, toggleCodeStatus } from "@/actions/codes";
import type { PromoCode } from "@/types";

export function CodesTable() {
  const t = useTranslations("codes");
  const tCommon = useTranslations("common");
  const [codes, setCodes] = useState<PromoCode[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const loadCodes = useCallback(async () => {
    try {
      const data = await getCodes();
      setCodes(data);
    } catch {
      toast.error("Failed to load codes");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCodes();
  }, [loadCodes]);

  async function handleCopy(code: string, id: string) {
    await navigator.clipboard.writeText(code);
    setCopiedId(id);
    toast.success(t("codeCopied"));
    setTimeout(() => setCopiedId(null), 2000);
  }

  async function handleToggle(id: string, currentActive: boolean) {
    try {
      await toggleCodeStatus(id, !currentActive);
      toast.success(t("statusUpdated"));
      loadCodes();
    } catch {
      toast.error("Failed to update status");
    }
  }

  function formatDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString("de-DE", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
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

  if (codes.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">{t("empty")}</p>
        <div className="mt-4">
          <CreateCodeDialog onCreated={loadCodes} />
        </div>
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
            <TableHead>{t("table.duration")}</TableHead>
            <TableHead>{t("table.createdBy")}</TableHead>
            <TableHead>{t("table.createdAt")}</TableHead>
            <TableHead>{t("table.status")}</TableHead>
            <TableHead>{t("table.uses")}</TableHead>
            <TableHead className="w-10" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {codes.map((code) => (
            <TableRow key={code.id}>
              <TableCell>
                <button
                  onClick={() => handleCopy(code.code, code.id)}
                  className="flex items-center gap-2 font-mono text-sm font-medium hover:text-primary transition-colors"
                >
                  {code.code}
                  {copiedId === code.id ? (
                    <Check className="h-3.5 w-3.5 text-success" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-muted-foreground" />
                  )}
                </button>
              </TableCell>
              <TableCell className="font-medium">
                <a
                  href={`https://www.instagram.com/${code.influencer_name}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  @{code.influencer_name}
                </a>
              </TableCell>
              <TableCell>
                {code.duration_days} {tCommon("days")}
              </TableCell>
              <TableCell className="text-muted-foreground text-xs">
                {code.created_by_email?.split("@")[0] || "—"}
              </TableCell>
              <TableCell className="text-muted-foreground">
                {formatDate(code.created_at)}
              </TableCell>
              <TableCell>
                <CodeStatusBadge code={code} />
              </TableCell>
              <TableCell>
                {code.times_used}
                {code.max_uses !== null && ` / ${code.max_uses}`}
              </TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon-xs">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem
                      onClick={() => handleToggle(code.id, code.is_active)}
                    >
                      {code.is_active ? t("deactivate") : t("activate")}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
