/**
 * Image utilities for production-ready image handling
 */

export const FALLBACK_PIZZA_IMAGE = 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=400&fit=crop';
export const FALLBACK_DRINK_IMAGE = 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&h=400&fit=crop';

/**
 * Real Dodo Pizza images (verified working URLs)
 */
export const DODO_PIZZA_IMAGES = {
  margarita: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/2ffc31bb-132c-4c99-b894-53f7107a1441.jpg',
  pepperoni: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/d2e337e9-e07a-4199-9cc1-501cc44cb8f8.jpg',
  fourCheese: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/b750f576-4a83-48e6-a283-5a8efb68c35d.jpg',
  meat: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/6652fec1-04df-49d8-8744-232f1032c44b.jpg',
  chicken: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/af553bf5-3887-4501-b88e-8f0f55229429.jpg',
  hawaiian: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/d48003cd-902c-4d9d-9f18-f86d11e3c1f7.jpg',
  vegetarian: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/30367198-f3bd-44ed-9314-6f717960da07.jpg',
  bbq: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/af553bf5-3887-4501-b88e-8f0f55229429.jpg',
  seafood: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/ec29465e-606b-4a04-a03e-da3940d37e0e.jpg',
  spicy: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/d2e337e9-e07a-4199-9cc1-501cc44cb8f8.jpg',
};

/**
 * Get image URL with fallback
 */
export function getImageUrl(url: string | null | undefined, fallback: string = FALLBACK_PIZZA_IMAGE): string {
  if (!url) return fallback;
  return url;
}

/**
 * Validate if image URL is accessible
 */
export async function validateImageUrl(url: string): Promise<boolean> {
  try {
    const response = await fetch(url, { method: 'HEAD' });
    return response.ok;
  } catch {
    return false;
  }
}
