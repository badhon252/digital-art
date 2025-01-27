/**
 * Represents an item in the action history
 */
export interface HistoryItem {
  id: number;
  action: string;
  details: string;
}

/**
 * Represents a drawing board
 */
export interface Board {
  id: string;
  name: string;
  data: string | null;
}
