import { WIN_SCORE } from '../../types/game';
import './ScoreDisplay.css';

interface ScoreDisplayProps {
  playerScore: number;
  computerScore: number;
}

export const ScoreDisplay = ({
  playerScore,
  computerScore,
}: ScoreDisplayProps) => {
  return (
    <div className="score-display" role="status" aria-live="polite">
      <div className="score-display__player">
        <span className="score-display__label">Player</span>
        <span className="score-display__value score-display__value--player">
          {playerScore}
        </span>
        <div className="score-display__progress">
          <div
            className="score-display__progress-bar score-display__progress-bar--player"
            style={{ width: `${(playerScore / WIN_SCORE) * 100}%` }}
          />
        </div>
      </div>

      <div className="score-display__vs">VS</div>

      <div className="score-display__computer">
        <span className="score-display__label">Computer</span>
        <span className="score-display__value score-display__value--computer">
          {computerScore}
        </span>
        <div className="score-display__progress">
          <div
            className="score-display__progress-bar score-display__progress-bar--computer"
            style={{ width: `${(computerScore / WIN_SCORE) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
};
