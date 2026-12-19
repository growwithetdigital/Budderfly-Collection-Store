import { CategoryFilter } from './store';

export type ConciergeActionType =
  | 'none'
  | 'section'
  | 'discover'
  | 'elephant'
  | 'wholesale'
  | 'privacy'
  | 'quiz';

export interface ConciergeSuggestedAction {
  type: ConciergeActionType;
  category?: CategoryFilter;
  label?: string;
}

export interface ConciergeHistoryEntry {
  role: 'user' | 'assistant';
  text: string;
}

export interface ConciergeResponsePayload {
  reply: string;
  recommendedProductIds: string[];
  suggestedAction?: ConciergeSuggestedAction;
}
