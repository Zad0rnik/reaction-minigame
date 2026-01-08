export type CellState = 'default' | 'active' | 'success' | 'failed';

export type GameStatus = 'idle' | 'playing' | 'ended';

export type Winner = 'player' | 'computer' | null;

export interface Position {
  row: number;
  col: number;
}

export interface GameState {
  grid: CellState[][];
  playerScore: number;
  computerScore: number;
  status: GameStatus;
  winner: Winner;
  activeCell: Position | null;
}

export type GameAction =
  | { type: 'START_GAME' }
  | { type: 'ACTIVATE_CELL'; position: Position }
  | { type: 'CELL_CLICKED'; position: Position }
  | { type: 'TIMEOUT' }
  | { type: 'RESET_GAME' };

export const GRID_SIZE = 10;
export const WIN_SCORE = 10;
