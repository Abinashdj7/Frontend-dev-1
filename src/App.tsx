import { useState } from "react";
import Card from "./components/Card";
import "./App.css";

const uniqueImages: string[] = [
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?auto=format&w=800&q=80",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&w=800&q=80",
  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&w=800&q=80",
  "https://images.unsplash.com/photo-1495562569060-2eec283d3391?auto=format&w=800&q=80",
];

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function App() {
  const [deck, setDeck] = useState<string[]>(() =>
    shuffleArray([...uniqueImages, ...uniqueImages])
  );
  const [flipped, setFlipped] = useState<boolean[]>(Array(12).fill(false));
  const [selected, setSelected] = useState<number[]>([]);
  const [isChecking, setIsChecking] = useState<boolean>(false);
  const [attempts, setAttempts] = useState<number>(0);
  const [matches, setMatches] = useState<number>(0);

  const handleCardClick = (index: number) => {
    if (isChecking || flipped[index]) return;

    const newFlipped = [...flipped];
    newFlipped[index] = true;
    setFlipped(newFlipped);

    const newSelected = [...selected, index];
    setSelected(newSelected);

    if (newSelected.length === 2) {
      const [a, b] = newSelected;

      setAttempts((prev) => prev + 1);

      if (deck[a] === deck[b]) {
        setMatches((prev) => prev + 1);
        setSelected([]);
      } else {
        setIsChecking(true);
        setTimeout(() => {
          const resetFlipped = [...newFlipped];
          resetFlipped[a] = false;
          resetFlipped[b] = false;
          setFlipped(resetFlipped);
          setSelected([]);
          setIsChecking(false);
        }, 1000);
      }
    }
  };

  const resetAll = () => {
    const newDeck = shuffleArray([...uniqueImages, ...uniqueImages]);
    setDeck(newDeck);
    setFlipped(Array(newDeck.length).fill(false));
    setSelected([]);
    setIsChecking(false);
    setAttempts(0);
    setMatches(0);
  };

  const allMatched = matches === uniqueImages.length;

  const getPerformanceEmoji = (): string => {
    if (attempts <= 12) return "🏆";
    if (attempts <= 18) return "😃";
    if (attempts <= 24) return "🙂";
    return "😅";
  };

  return (
    <div className="app-wrapper">
      <div className="grid-container">
        {deck.map((src, index) => (
          <Card
            key={index}
            imgSrc={src}
            alt={`Card ${index + 1}`}
            flipped={flipped[index]}
            onClick={() => handleCardClick(index)}
          />
        ))}
      </div>

      <div className="score-board">
        <p>Attempts: {attempts}</p>
        <p>
          Matches: {matches} / {uniqueImages.length}
        </p>
        {allMatched && (
          <p className="final-score">
            {getPerformanceEmoji()} Final Score: {matches} matches in{" "}
            {attempts} attempts!
          </p>
        )}
      </div>

      <button className="reset-button" onClick={resetAll}>
        Reset Cards
      </button>
    </div>
  );
}
