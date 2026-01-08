# Reaction Grid Mini-Game

A fast-paced reaction game built with React and TypeScript. Test your reflexes by clicking highlighted cells before time runs out!

## Game Rules

1. **Setup**: Enter the time limit (in milliseconds) and click "Start Game"
2. **Gameplay**:
   - A random blue cell turns yellow (highlighted)
   - Click the yellow cell within the time limit to score a point (cell turns green)
   - If you miss the time limit, the computer scores (cell turns red)
3. **Winning**: First to reach 10 points wins!

## Features

- 10x10 interactive grid
- Configurable time limit (100-5000ms)
- Real-time score tracking with progress bars
- Custom victory/defeat modal
- Responsive design for all screen sizes
- Smooth animations and visual feedback
- Keyboard accessible

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **CSS3** - Styling with CSS custom properties

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/reaction-grid.git
   cd reaction-grid
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Cell/           # Individual grid cell
│   ├── Controls/       # Start button and time input
│   ├── GameBoard/      # 10x10 grid container
│   ├── Modal/          # Game results modal
│   └── ScoreDisplay/   # Score tracker
├── hooks/
│   └── useGame.ts      # Game logic and state management
├── types/
│   └── game.ts         # TypeScript type definitions
├── App.tsx             # Main application component
├── App.css             # App styles
├── index.css           # Global styles
└── main.tsx            # Application entry point
```

## Game Difficulty Tips

- **Easy**: 2000-3000ms
- **Medium**: 1000-1500ms
- **Hard**: 500-800ms
- **Expert**: 200-400ms

## License

MIT
