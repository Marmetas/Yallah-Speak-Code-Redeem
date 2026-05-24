"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { CodesTable } from "@/components/codes/codes-table";
import { CreateCodeDialog } from "@/components/codes/create-code-dialog";

export default function CodesPage() {
  const t = useTranslations("codes");
  const [key, setKey] = useState(0);

  function handleCreated() {
    setKey((k) => k + 1);
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{t("title")}</h1>
          <p className="text-sm text-muted-foreground mt-1">{t("subtitle")}</p>
        </div>
        <CreateCodeDialog onCreated={handleCreated} />
      </div>
      <CodesTable key={key} />
    </div>
  );
}
