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
  const [influencer, setInfluencer] = useState("");
  const [duration, setDuration] = useState("30");
  const [maxUses, setMaxUses] = useState("1");
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      await createCode({
        influencer_name: influencer,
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
    setInfluencer("");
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
            <Label htmlFor="influencer">{t("dialog.influencer")}</Label>
            <Input
              id="influencer"
              value={influencer}
              onChange={(e) => setInfluencer(e.target.value)}
              placeholder={t("dialog.influencerPlaceholder")}
              required
            />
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
              disabled={loading || !influencer.trim()}
            >
              {loading ? t("dialog.creating") : tCommon("create")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
