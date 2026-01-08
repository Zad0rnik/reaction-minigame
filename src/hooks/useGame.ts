import { useReducer, useCallback, useRef, useEffect } from 'react';
import type {
  GameState,
  GameAction,
  CellState,
  Position,
} from '../types/game';
import { GRID_SIZE, WIN_SCORE } from '../types/game';

const createInitialGrid = (): CellState[][] => {
  return Array(GRID_SIZE)
    .fill(null)
    .map(() => Array(GRID_SIZE).fill('default'));
};

const initialState: GameState = {
  grid: createInitialGrid(),
  playerScore: 0,
  computerScore: 0,
  status: 'idle',
  winner: null,
  activeCell: null,
};

const getAvailableCells = (grid: CellState[][]): Position[] => {
  const available: Position[] = [];
  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      if (grid[row][col] === 'default') {
        available.push({ row, col });
      }
    }
  }
  return available;
};

const getRandomCell = (available: Position[]): Position | null => {
  if (available.length === 0) return null;
  const index = Math.floor(Math.random() * available.length);
  return available[index];
};

const gameReducer = (
  state: GameState,
  action: GameAction
): GameState => {
  switch (action.type) {
    case 'START_GAME': {
      return {
        ...initialState,
        grid: createInitialGrid(),
        status: 'playing',
      };
    }

    case 'ACTIVATE_CELL': {
      const newGrid = state.grid.map((row) => [...row]);
      newGrid[action.position.row][action.position.col] = 'active';
      return {
        ...state,
        grid: newGrid,
        activeCell: action.position,
      };
    }

    case 'CELL_CLICKED': {
      if (!state.activeCell) return state;
      if (
        action.position.row !== state.activeCell.row ||
        action.position.col !== state.activeCell.col
      ) {
        return state;
      }

      const newGrid = state.grid.map((row) => [...row]);
      newGrid[state.activeCell.row][state.activeCell.col] = 'success';
      const newPlayerScore = state.playerScore + 1;

      const isWinner = newPlayerScore >= WIN_SCORE;

      return {
        ...state,
        grid: newGrid,
        playerScore: newPlayerScore,
        activeCell: null,
        status: isWinner ? 'ended' : 'playing',
        winner: isWinner ? 'player' : null,
      };
    }

    case 'TIMEOUT': {
      if (!state.activeCell) return state;

      const newGrid = state.grid.map((row) => [...row]);
      newGrid[state.activeCell.row][state.activeCell.col] = 'failed';
      const newComputerScore = state.computerScore + 1;

      const isWinner = newComputerScore >= WIN_SCORE;

      return {
        ...state,
        grid: newGrid,
        computerScore: newComputerScore,
        activeCell: null,
        status: isWinner ? 'ended' : 'playing',
        winner: isWinner ? 'computer' : null,
      };
    }

    case 'RESET_GAME': {
      return {
        ...initialState,
        grid: createInitialGrid(),
      };
    }

    default:
      return state;
  }
};

export const useGame = (timeLimit: number) => {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  const timerRef = useRef<number | null>(null);
  const isProcessingRef = useRef(false);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const activateNextCell = useCallback(() => {
    const available = getAvailableCells(state.grid);
    const nextCell = getRandomCell(available);

    if (nextCell && state.status === 'playing' && !state.winner) {
      dispatch({ type: 'ACTIVATE_CELL', position: nextCell });
    }
  }, [state.grid, state.status, state.winner]);

  // Handle timer for active cell
  useEffect(() => {
    if (state.activeCell && state.status === 'playing') {
      clearTimer();
      timerRef.current = window.setTimeout(() => {
        dispatch({ type: 'TIMEOUT' });
      }, timeLimit);
    }

    return clearTimer;
  }, [state.activeCell, state.status, timeLimit, clearTimer]);

  // Activate next cell after scoring (with small delay for visual feedback)
  useEffect(() => {
    if (
      state.status === 'playing' &&
      !state.activeCell &&
      !state.winner &&
      !isProcessingRef.current
    ) {
      isProcessingRef.current = true;
      const activationTimer = window.setTimeout(() => {
        activateNextCell();
        isProcessingRef.current = false;
      }, 300);

      return () => {
        clearTimeout(activationTimer);
        isProcessingRef.current = false;
      };
    }
  }, [
    state.status,
    state.activeCell,
    state.winner,
    activateNextCell,
  ]);

  const startGame = useCallback(() => {
    clearTimer();
    isProcessingRef.current = false;
    dispatch({ type: 'START_GAME' });
  }, [clearTimer]);

  const handleCellClick = useCallback(
    (position: Position) => {
      if (state.status !== 'playing' || !state.activeCell) return;

      if (
        position.row === state.activeCell.row &&
        position.col === state.activeCell.col
      ) {
        clearTimer();
        dispatch({ type: 'CELL_CLICKED', position });
      }
    },
    [state.status, state.activeCell, clearTimer]
  );

  const resetGame = useCallback(() => {
    clearTimer();
    isProcessingRef.current = false;
    dispatch({ type: 'RESET_GAME' });
  }, [clearTimer]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearTimer();
    };
  }, [clearTimer]);

  return {
    grid: state.grid,
    playerScore: state.playerScore,
    computerScore: state.computerScore,
    status: state.status,
    winner: state.winner,
    startGame,
    handleCellClick,
    resetGame,
  };
};
