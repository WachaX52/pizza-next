/**
 * Application constants
 */

export const APP_NAME = 'Pizza Delivery';
export const APP_DESCRIPTION = 'Найсмачніші піци з доставкою додому';

export const DELIVERY_FEE = 50; // UAH
export const FREE_DELIVERY_THRESHOLD = 500; // UAH

export const ROUTES = {
  HOME: '/',
  PIZZAS: '/',
  DRINKS: '/drinks',
  PROMOTIONS: '/promotions',
  CART: '/cart',
  CHECKOUT: '/checkout',
  PROFILE: '/profile',
  THANK_YOU: '/thank-you',
} as const;

export const API_ROUTES = {
  PIZZAS: '/api/pizzas',
  DRINKS: '/api/drinks',
  PROMOTIONS: '/api/promotions',
  ORDERS: '/api/orders',
  AI: '/api/ai',
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    LOGOUT: '/api/auth/logout',
    ME: '/api/auth/me',
  },
} as const;

export const ITEM_TYPES = {
  PIZZA: 'pizza',
  DRINK: 'drink',
} as const;

export const PROMOTION_TYPES = {
  PERCENTAGE: 'percentage',
  COMBO: 'combo',
  BOGO: 'bogo',
  FREE_DELIVERY: 'free_delivery',
  FIXED_AMOUNT: 'fixed_amount',
} as const;
