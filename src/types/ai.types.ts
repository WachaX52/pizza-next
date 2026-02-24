export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export type AiResponse = 
  | { action: 'recommend'; text: string }
  | { action: 'add_to_cart'; pizzaId: number; text: string };

export interface AiApiRequest {
  message: string;
  cart: Array<{ id: number; name: string; quantity: number }>;
}

export interface AiApiResponse {
  response: AiResponse;
  error?: string;
}
