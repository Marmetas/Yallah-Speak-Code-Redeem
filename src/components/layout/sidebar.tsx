"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { TicketPercent, ArrowLeftRight, BarChart3, Settings, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const navItems = [
  { href: "/codes", icon: TicketPercent, labelKey: "codes" as const },
  { href: "/redemptions", icon: ArrowLeftRight, labelKey: "redemptions" as const },
  { href: "/stats", icon: BarChart3, labelKey: "stats" as const },
  { href: "/settings", icon: Settings, labelKey: "settings" as const },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("nav");
  const tCommon = useTranslations("common");

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <aside className="hidden md:flex md:w-16 xl:w-64 flex-col border-r border-sidebar-border bg-sidebar shrink-0">
      <div className="flex items-center h-16 px-3 xl:px-6 border-b border-sidebar-border">
        <Link href="/codes" className="flex items-center gap-3">
          <Image
            src="/logo-icon.png"
            alt="Yallah Speak"
            width={32}
            height={32}
            className="rounded-lg"
          />
          <span className="hidden xl:block text-lg font-bold text-foreground">
            Yallah Speak
          </span>
        </Link>
      </div>

      <nav className="flex-1 py-4 px-2 xl:px-3 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          const label = t(item.labelKey);

          return (
            <Tooltip key={item.href} delayDuration={0}>
              <TooltipTrigger asChild>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                    isActive
                      ? "bg-brand-subtle text-sidebar-active"
                      : "text-sidebar-foreground hover:bg-sidebar-hover hover:text-foreground"
                  )}
                >
                  <item.icon className="h-5 w-5 shrink-0" />
                  <span className="hidden xl:block">{label}</span>
                </Link>
              </TooltipTrigger>
              <TooltipContent side="right" className="xl:hidden">
                {label}
              </TooltipContent>
            </Tooltip>
          );
        })}
      </nav>

      <div className="border-t border-sidebar-border p-2 xl:p-3">
        <Tooltip delayDuration={0}>
          <TooltipTrigger asChild>
            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-sidebar-foreground hover:bg-sidebar-hover hover:text-foreground transition-colors"
            >
              <LogOut className="h-5 w-5 shrink-0" />
              <span className="hidden xl:block">{tCommon("logout")}</span>
            </button>
          </TooltipTrigger>
          <TooltipContent side="right" className="xl:hidden">
            {tCommon("logout")}
          </TooltipContent>
        </Tooltip>
      </div>
    </aside>
  );
}
