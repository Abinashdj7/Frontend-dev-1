import "../App.css";

interface CardProps {
  imgSrc: string;
  alt?: string;
  flipped: boolean;
  onClick: () => void;
}

export default function Card({ imgSrc, alt, flipped, onClick }: CardProps) {
  return (
    <div
      className={`card ${flipped ? "show-image" : "show-red"}`}
      onClick={onClick}
    >
      {flipped ? (
        <img src={imgSrc} alt={alt || "Card image"} />
      ) : (
        <div className="card-back" />
      )}
    </div>
  );
}
