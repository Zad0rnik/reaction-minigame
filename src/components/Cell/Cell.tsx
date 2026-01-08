import type { CellState, Position } from '../../types/game';
import './Cell.css';

interface CellProps {
  state: CellState;
  position: Position;
  onClick: (position: Position) => void;
}

export const Cell = ({ state, position, onClick }: CellProps) => {
  const handleClick = () => {
    onClick(position);
  };

  return (
    <button
      className={`cell cell--${state}`}
      onClick={handleClick}
      disabled={state !== 'active'}
      aria-label={`Cell ${position.row + 1}-${
        position.col + 1
      }, ${state}`}
    />
  );
};
