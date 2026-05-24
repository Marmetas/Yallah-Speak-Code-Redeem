"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { createCode } from "@/actions/codes";
import { DURATION_OPTIONS } from "@/lib/constants";

export function CreateCodeDialog({ onCreated }: { onCreated: () => void }) {
  const t = useTranslations("codes");
  const tCommon = useTranslations("common");
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [instagramUrl, setInstagramUrl] = useState("");
  const [duration, setDuration] = useState("30");
  const [maxUses, setMaxUses] = useState("1");

  function extractUsername(url: string): string | null {
    const match = url.match(
      /(?:https?:\/\/)?(?:www\.)?instagram\.com\/([a-zA-Z0-9_.]+)\/?/
    );
    return match ? match[1] : null;
  }

  const username = extractUsername(instagramUrl);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!username) return;
    setLoading(true);

    try {
      await createCode({
        influencer_name: username,
        duration_days: parseInt(duration),
        max_uses: parseInt(maxUses),
        expires_at: null,
      });

      toast.success(t("codeCreated"));
      setOpen(false);
      resetForm();
      onCreated();
    } catch {
      toast.error("Failed to create code");
    } finally {
      setLoading(false);
    }
  }

  function resetForm() {
    setInstagramUrl("");
    setDuration("30");
    setMaxUses("1");
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-primary hover:bg-brand-hover">
          <Plus className="h-4 w-4" />
          {t("createCode")}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("dialog.title")}</DialogTitle>
          <DialogDescription>{t("dialog.subtitle")}</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="instagramUrl">{t("dialog.instagramLink")}</Label>
            <Input
              id="instagramUrl"
              value={instagramUrl}
              onChange={(e) => setInstagramUrl(e.target.value)}
              placeholder="https://www.instagram.com/username/"
              required
            />
            {instagramUrl && (
              <p className="text-sm text-muted-foreground">
                {username ? (
                  <>Influencer: <span className="font-medium text-foreground">@{username}</span></>
                ) : (
                  <span className="text-destructive">{t("dialog.invalidLink")}</span>
                )}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>{t("dialog.duration")}</Label>
              <Select value={duration} onValueChange={setDuration}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {DURATION_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={String(opt.value)}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="maxUses">{t("dialog.maxUses")}</Label>
              <Input
                id="maxUses"
                type="number"
                min="1"
                value={maxUses}
                onChange={(e) => setMaxUses(e.target.value)}
                required
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={loading}
            >
              {tCommon("cancel")}
            </Button>
            <Button
              type="submit"
              className="bg-primary hover:bg-brand-hover"
              disabled={loading || !username}
            >
              {loading ? t("dialog.creating") : tCommon("create")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
