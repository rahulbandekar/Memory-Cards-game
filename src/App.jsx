import { Card } from "./components/Card";
import { GameHeader } from "./components/GameHeader";
import { useGameLogic } from "./hooks/useGameLogic";
import { WinMessage } from "./components/WinMessage";

const cardValues = [
  "🍎",
  "🍌",
  "🍇",
  "🍓",
  "🍒",
  "🍑",
  "🍊",
  "🍋",
  "🍎",
  "🍌",
  "🍇",
  "🍓",
  "🍒",
  "🍑",
  "🍊",
  "🍋",
];

function App() {
  const {cards, score, moves, isGameComplete, initializeCards, handleCardClick } = useGameLogic(cardValues)

  return (
    <div className="app">
      <GameHeader score={score} moves={moves} onReset={initializeCards} />
      {isGameComplete && <WinMessage moves={moves} />}
      <div className="cards-grid">
        {cards.map((card) => (
          <Card card={card} onClick={handleCardClick} />
        ))}
      </div>
    </div>
  );
}

export default App;
