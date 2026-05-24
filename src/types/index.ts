export interface PromoCode {
  id: string;
  code: string;
  description: string | null;
  influencer_name: string;
  duration_days: number;
  max_uses: number | null;
  times_used: number;
  is_active: boolean;
  expires_at: string | null;
  created_by_email: string | null;
  created_at: string;
}

export interface PromoRedemption {
  id: string;
  promo_code_id: string;
  user_id: string;
  duration_days: number;
  rc_granted: boolean;
  redeemed_at: string;
  promo_codes?: {
    code: string;
    influencer_name: string;
  };
  user_email?: string;
}

export interface PromoStats {
  totalCodes: number;
  totalRedemptions: number;
  activeCodes: number;
  expiredCodes: number;
}
