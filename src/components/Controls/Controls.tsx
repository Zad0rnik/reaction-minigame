import type { ChangeEvent } from 'react';
import type { GameStatus } from '../../types/game';
import './Controls.css';

interface ControlsProps {
  timeLimit: number;
  onTimeLimitChange: (value: number) => void;
  onStart: () => void;
  onReset: () => void;
  gameStatus: GameStatus;
}

export const Controls = ({
  timeLimit,
  onTimeLimitChange,
  onStart,
  onReset,
  gameStatus,
}: ControlsProps) => {
  const handleTimeChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value, 10);
    if (!isNaN(value) && value > 0) {
      onTimeLimitChange(value);
    }
  };

  const isPlaying = gameStatus === 'playing';

  return (
    <div className="controls">
      <div className="controls__input-group">
        <label htmlFor="time-input" className="controls__label">
          Time (ms)
        </label>
        <input
          id="time-input"
          type="number"
          className="controls__input"
          value={timeLimit}
          onChange={handleTimeChange}
          min={100}
          max={5000}
          step={100}
          disabled={isPlaying}
          aria-describedby="time-hint"
        />
        <span id="time-hint" className="controls__hint">
          100 - 5000ms
        </span>
      </div>

      <div className="controls__buttons">
        {gameStatus === 'idle' ? (
          <button
            className="controls__button controls__button--start"
            onClick={onStart}
          >
            <span className="controls__button-icon">▶</span>
            Start Game
          </button>
        ) : (
          <button
            className="controls__button controls__button--reset"
            onClick={onReset}
          >
            <span className="controls__button-icon">↺</span>
            Reset Game
          </button>
        )}
      </div>
    </div>
  );
};
