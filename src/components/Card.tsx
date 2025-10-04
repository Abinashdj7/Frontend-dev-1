import React from "react";
import "../App.css";

export default function Card({ imgSrc, alt, flipped, onClick }) {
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
