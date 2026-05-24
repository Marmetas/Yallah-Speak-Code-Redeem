"use client";

import { useTranslations } from "next-intl";
import { ChangePasswordForm } from "@/components/settings/change-password-form";

export default function SettingsPage() {
  const t = useTranslations("settings");

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">{t("title")}</h1>
        <p className="text-sm text-muted-foreground mt-1">{t("subtitle")}</p>
      </div>
      <ChangePasswordForm />
    </div>
  );
}
