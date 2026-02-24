import { CartItem } from '@/types/cart.types';
import { 
  Promotion, 
  PromotionValidation, 
  AppliedPromotion,
  CartWithPromotion 
} from '@/types/promotion.types';
import { DELIVERY_FEE, ITEM_TYPES } from '@/constants';

/**
 * Promotion Engine - Business logic for promotions
 */

// Helper: Get item type from cart item
function getItemType(item: CartItem): 'pizza' | 'drink' | 'other' {
  // Use explicit type if available
  if (item.type) return item.type;
  
  // Fallback to price-based heuristic
  if (item.price >= 200) return ITEM_TYPES.PIZZA as 'pizza';
  if (item.price < 100) return ITEM_TYPES.DRINK as 'drink';
  return 'other';
}

// Helper: Count items by type
function countItemsByType(items: CartItem[]): { pizza: number; drink: number; other: number } {
  return items.reduce((acc, item) => {
    const type = getItemType(item);
    acc[type] += item.quantity;
    return acc;
  }, { pizza: 0, drink: 0, other: 0 });
}

/**
 * Validate if promotion can be applied to cart
 */
export function validatePromotion(
  promotion: Promotion,
  cart: CartItem[]
): PromotionValidation {
  if (!promotion.active) {
    return { valid: false, reason: 'Акція неактивна' };
  }

  const conditions = promotion.conditions;
  const itemCounts = countItemsByType(cart);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Check minimum items
  if (conditions.min_items && totalItems < conditions.min_items) {
    return {
      valid: false,
      reason: `Потрібно мінімум ${conditions.min_items} товарів (зараз: ${totalItems})`,
    };
  }

  // Check minimum total
  if (conditions.min_total && subtotal < conditions.min_total) {
    const missing = conditions.min_total - subtotal;
    return {
      valid: false,
      reason: `Потрібно додати товарів ще на ${missing}₴`,
    };
  }

  // Check required items
  if (conditions.required_items) {
    const missing: { pizza?: number; drink?: number } = {};

    if (conditions.required_items.pizza) {
      const required = conditions.required_items.pizza;
      if (itemCounts.pizza < required) {
        missing.pizza = required - itemCounts.pizza;
      }
    }

    if (conditions.required_items.drink) {
      const required = conditions.required_items.drink;
      if (itemCounts.drink < required) {
        missing.drink = required - itemCounts.drink;
      }
    }

    if (Object.keys(missing).length > 0) {
      const reasons: string[] = [];
      if (missing.pizza) reasons.push(`${missing.pizza} піцу`);
      if (missing.drink) reasons.push(`${missing.drink} напій`);
      
      return {
        valid: false,
        reason: `Потрібно додати: ${reasons.join(' та ')}`,
        missingItems: missing,
      };
    }
  }

  // Check item types
  if (conditions.item_types && conditions.item_types.length > 0) {
    const hasRequiredTypes = conditions.item_types.every(type => {
      if (type === 'pizza') return itemCounts.pizza > 0;
      if (type === 'drink') return itemCounts.drink > 0;
      return false;
    });

    if (!hasRequiredTypes) {
      return {
        valid: false,
        reason: `Потрібні товари типу: ${conditions.item_types.join(', ')}`,
      };
    }
  }

  return { valid: true };
}

/**
 * Calculate discount amount for a promotion
 */
export function calculateDiscount(
  promotion: Promotion,
  cart: CartItem[]
): number {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCounts = countItemsByType(cart);

  switch (promotion.type) {
    case 'percentage':
      return Math.round(subtotal * (promotion.discount_percent / 100));

    case 'fixed_amount':
      return promotion.discount_amount;

    case 'bogo': // Buy One Get One (2 за ціною 1)
      // Find cheapest pizza and make it free
      const pizzas = cart
        .filter(item => getItemType(item) === 'pizza')
        .sort((a, b) => a.price - b.price);
      
      if (pizzas.length >= 2) {
        // Get the cheapest pizza price
        return pizzas[0].price;
      }
      return 0;

    case 'combo': // Pizza + Drink combo
      // Give discount on the drink
      const drinks = cart.filter(item => getItemType(item) === 'drink');
      if (itemCounts.pizza >= 1 && drinks.length > 0) {
        const cheapestDrink = Math.min(...drinks.map(d => d.price));
        return Math.round(cheapestDrink * (promotion.discount_percent / 100));
      }
      return 0;

    case 'free_delivery':
      // This doesn't affect cart total, handled separately
      return 0;

    default:
      return 0;
  }
}

/**
 * Apply promotion to cart
 */
export function applyPromotion(
  promotion: Promotion,
  cart: CartItem[]
): AppliedPromotion | null {
  const validation = validatePromotion(promotion, cart);
  
  if (!validation.valid) {
    return null;
  }

  const discount = calculateDiscount(promotion, cart);

  return {
    promotion,
    discount,
    appliedAt: new Date(),
  };
}

/**
 * Calculate cart total with promotion
 */
export function calculateCartTotal(
  cart: CartItem[],
  appliedPromotion?: AppliedPromotion | null,
  deliveryFee: number = DELIVERY_FEE
): CartWithPromotion {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  
  let discount = 0;
  let finalDeliveryFee = deliveryFee;

  if (appliedPromotion) {
    discount = appliedPromotion.discount;
    
    // Free delivery promotion
    if (appliedPromotion.promotion.type === 'free_delivery') {
      finalDeliveryFee = 0;
    }
  }

  const total = Math.max(0, subtotal - discount + finalDeliveryFee);

  return {
    subtotal,
    discount,
    deliveryFee: finalDeliveryFee,
    total,
    appliedPromotion: appliedPromotion || undefined,
  };
}

/**
 * Get available promotions for cart (for AI assistant)
 */
export function getAvailablePromotionsForCart(
  promotions: Promotion[],
  cart: CartItem[]
): {
  available: Promotion[];
  almostAvailable: Array<{ promotion: Promotion; validation: PromotionValidation }>;
  unavailable: Promotion[];
} {
  const available: Promotion[] = [];
  const almostAvailable: Array<{ promotion: Promotion; validation: PromotionValidation }> = [];
  const unavailable: Promotion[] = [];

  promotions.forEach(promotion => {
    const validation = validatePromotion(promotion, cart);
    
    if (validation.valid) {
      available.push(promotion);
    } else if (validation.missingItems) {
      // Close to being available
      almostAvailable.push({ promotion, validation });
    } else {
      unavailable.push(promotion);
    }
  });

  return { available, almostAvailable, unavailable };
}

/**
 * Generate AI recommendation for promotions
 */
export function generatePromotionRecommendation(
  promotions: Promotion[],
  cart: CartItem[],
  currentPromotion?: AppliedPromotion | null
): string {
  if (cart.length === 0) {
    return 'Додайте товари в кошик, щоб побачити доступні акції!';
  }

  const { available, almostAvailable } = getAvailablePromotionsForCart(promotions, cart);

  if (currentPromotion) {
    return `Зараз активна акція "${currentPromotion.promotion.title}". Ви економите ${currentPromotion.discount}₴!`;
  }

  if (available.length > 0) {
    const best = available[0];
    const potentialDiscount = calculateDiscount(best, cart);
    return `Ви можете активувати акцію "${best.title}" і заощадити ${potentialDiscount}₴!`;
  }

  if (almostAvailable.length > 0) {
    const closest = almostAvailable[0];
    const { promotion, validation } = closest;
    
    let suggestion = `Якщо ${validation.reason?.toLowerCase()}, ви зможете скористатися акцією "${promotion.title}"`;
    
    if (validation.missingItems) {
      if (validation.missingItems.pizza) {
        suggestion += ` та заощадити на піцах`;
      }
      if (validation.missingItems.drink) {
        suggestion += ` та отримати знижку на напої`;
      }
    }
    
    return suggestion + '!';
  }

  return 'Продовжуйте додавати товари, щоб розблокувати акції!';
}
