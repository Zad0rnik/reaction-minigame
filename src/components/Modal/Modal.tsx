import { useEffect, useRef } from 'react';
import type { Winner } from '../../types/game';
import './Modal.css';

interface ModalProps {
  isOpen: boolean;
  winner: Winner;
  playerScore: number;
  computerScore: number;
  onPlayAgain: () => void;
  onClose: () => void;
}

export const Modal = ({
  isOpen,
  winner,
  playerScore,
  computerScore,
  onPlayAgain,
  onClose,
}: ModalProps) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      previousActiveElement.current =
        document.activeElement as HTMLElement;
      modalRef.current?.focus();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      previousActiveElement.current?.focus();
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isPlayerWinner = winner === 'player';

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        ref={modalRef}
        className={`modal ${
          isPlayerWinner ? 'modal--victory' : 'modal--defeat'
        }`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        tabIndex={-1}
      >
        <button
          className="modal__close"
          onClick={onClose}
          aria-label="Close modal"
        >
          ×
        </button>

        <div className="modal__content">
          <div className="modal__icon">
            {isPlayerWinner ? '🏆' : '💻'}
          </div>

          <h2 id="modal-title" className="modal__title">
            {isPlayerWinner ? 'Victory!' : 'Game Over'}
          </h2>

          <p className="modal__message">
            {isPlayerWinner
              ? 'Congratulations! Your reflexes are on point!'
              : 'The computer wins this round. Try again!'}
          </p>

          <div className="modal__scores">
            <div className="modal__score modal__score--player">
              <span className="modal__score-label">You</span>
              <span className="modal__score-value">
                {playerScore}
              </span>
            </div>
            <span className="modal__score-divider">—</span>
            <div className="modal__score modal__score--computer">
              <span className="modal__score-label">Computer</span>
              <span className="modal__score-value">
                {computerScore}
              </span>
            </div>
          </div>

          <div className="modal__actions">
            <button
              className="modal__button modal__button--primary"
              onClick={onPlayAgain}
            >
              Play Again
            </button>
            <button
              className="modal__button modal__button--secondary"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
