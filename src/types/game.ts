export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Card {
  id: string;
  icon: string;
  color: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface GameConfig {
  rows: number;
  cols: number;
  pairs: number;
}

export interface GameStats {
  moves: number;
  time: number;
  remainingPairs: number;
  isComplete: boolean;
}