export type PromotionType = 'percentage' | 'combo' | 'bogo' | 'free_delivery' | 'fixed_amount';

export interface PromotionConditions {
  min_items?: number;
  item_types?: string[]; // ['pizza', 'drink']
  min_total?: number;
  required_items?: {
    pizza?: number;
    drink?: number;
  };
  max_uses?: number;
}

export interface Promotion {
  id: number;
  title: string;
  description: string;
  discount_percent: number;
  discount_amount: number;
  image: string;
  type: PromotionType;
  conditions: PromotionConditions;
  stackable: boolean;
  active: boolean;
  priority: number;
  created_at: string;
}

export interface PromotionValidation {
  valid: boolean;
  reason?: string;
  missingItems?: {
    pizza?: number;
    drink?: number;
  };
}

export interface AppliedPromotion {
  promotion: Promotion;
  discount: number;
  appliedAt: Date;
}

export interface CartWithPromotion {
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  appliedPromotion?: AppliedPromotion;
}
