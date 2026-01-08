import { Cell } from '../Cell/Cell';
import type { CellState, Position } from '../../types/game';
import { GRID_SIZE } from '../../types/game';
import './GameBoard.css';

interface GameBoardProps {
  grid: CellState[][];
  onCellClick: (position: Position) => void;
}

export const GameBoard = ({ grid, onCellClick }: GameBoardProps) => {
  return (
    <div className="game-board" role="grid" aria-label="Game board">
      {Array.from({ length: GRID_SIZE }, (_, row) => (
        <div key={row} className="game-board__row" role="row">
          {Array.from({ length: GRID_SIZE }, (_, col) => (
            <Cell
              key={`${row}-${col}`}
              state={grid[row][col]}
              position={{ row, col }}
              onClick={onCellClick}
            />
          ))}
        </div>
      ))}
    </div>
  );
};
