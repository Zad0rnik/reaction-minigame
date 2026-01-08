import { useState, useCallback, useEffect, useRef } from 'react';
import { GameBoard } from './components/GameBoard/GameBoard';
import { Controls } from './components/Controls/Controls';
import { ScoreDisplay } from './components/ScoreDisplay/ScoreDisplay';
import { Modal } from './components/Modal/Modal';
import { useGame } from './hooks/useGame';
import './App.css';

const DEFAULT_TIME_LIMIT = 1000;

function App() {
  const [timeLimit, setTimeLimit] = useState(DEFAULT_TIME_LIMIT);
  const [showModal, setShowModal] = useState(false);
  const hasShownModalRef = useRef(false);

  const {
    grid,
    playerScore,
    computerScore,
    status,
    winner,
    startGame,
    handleCellClick,
    resetGame,
  } = useGame(timeLimit);

  // Show modal when game ends (only once per game)
  useEffect(() => {
    if (winner && !hasShownModalRef.current) {
      setTimeout(() => {
        setShowModal(true);
        hasShownModalRef.current = true;
      }, 0);
    }
  }, [winner]);

  const handleStart = useCallback(() => {
    setShowModal(false);
    hasShownModalRef.current = false;
    startGame();
  }, [startGame]);

  const handleReset = useCallback(() => {
    setShowModal(false);
    hasShownModalRef.current = false;
    resetGame();
  }, [resetGame]);

  const handleCloseModal = useCallback(() => {
    setShowModal(false);
  }, []);

  const handlePlayAgain = useCallback(() => {
    setShowModal(false);
    hasShownModalRef.current = false;
    startGame();
  }, [startGame]);

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Reaction Grid</h1>
        <p className="app__subtitle">
          Test your reflexes! Click the yellow cells before time runs
          out.
        </p>
      </header>

      <main className="app__main">
        <ScoreDisplay
          playerScore={playerScore}
          computerScore={computerScore}
        />

        <GameBoard grid={grid} onCellClick={handleCellClick} />

        <Controls
          timeLimit={timeLimit}
          onTimeLimitChange={setTimeLimit}
          onStart={handleStart}
          onReset={handleReset}
          gameStatus={status}
        />
      </main>

      <footer className="app__footer">
        <p>First to 10 points wins! Lower time = harder difficulty</p>
      </footer>

      <Modal
        isOpen={showModal}
        winner={winner}
        playerScore={playerScore}
        computerScore={computerScore}
        onPlayAgain={handlePlayAgain}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default App;
