"use server";

import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import { getAuthenticatedAdmin } from "./auth-guard";
import { CODE_PREFIX, CODE_LENGTH, CODE_CHARS } from "@/lib/constants";
import type { PromoCode } from "@/types";

function generateCode(): string {
  let result = "";
  for (let i = 0; i < CODE_LENGTH; i++) {
    result += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
  }
  return `${CODE_PREFIX}-${result}`;
}

export async function getCodes(): Promise<PromoCode[]> {
  await getAuthenticatedAdmin();
  const supabase = createAdminClient();

  const { data, error } = await supabase
    .from("promo_codes")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function createCode(formData: {
  influencer_name: string;
  duration_days: number;
  max_uses: number;
  expires_at: string | null;
}): Promise<PromoCode> {
  const user = await getAuthenticatedAdmin();
  const supabase = createAdminClient();

  let code: string;
  let attempts = 0;

  while (true) {
    code = generateCode();
    const { data: existing } = await supabase
      .from("promo_codes")
      .select("id")
      .eq("code", code)
      .maybeSingle();

    if (!existing) break;
    attempts++;
    if (attempts > 10) throw new Error("Failed to generate unique code");
  }

  const { data, error } = await supabase
    .from("promo_codes")
    .insert({
      code,
      influencer_name: formData.influencer_name.trim(),
      duration_days: formData.duration_days,
      max_uses: formData.max_uses,
      expires_at: formData.expires_at || null,
      created_by_email: user.email,
    })
    .select()
    .single();

  if (error) throw new Error(error.message);

  revalidatePath("/codes");
  revalidatePath("/stats");
  return data;
}

export async function toggleCodeStatus(
  id: string,
  isActive: boolean
): Promise<void> {
  await getAuthenticatedAdmin();
  const supabase = createAdminClient();

  const { error } = await supabase
    .from("promo_codes")
    .update({ is_active: isActive })
    .eq("id", id);

  if (error) throw new Error(error.message);

  revalidatePath("/codes");
  revalidatePath("/stats");
}
