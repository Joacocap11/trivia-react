import { useState } from "react";

export default function StartScreen({ onStart }) {
  const [playerName, setPlayerName] = useState("");

  function handleStart() {
    const trimmedName = playerName.trim();
    if (!trimmedName) return;
    onStart(trimmedName);
  }

  return (
    <div className="center-block">
      <h2>Ingresá tu nombre para jugar</h2>

      <input
        className="input"
        type="text"
        placeholder="Tu nombre"
        value={playerName}
        onChange={(e) => setPlayerName(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleStart();
        }}
      />

      <div style={{ marginTop: 16 }}>
        <button className="button button-primary" onClick={handleStart}>
          Empezar partida
        </button>
      </div>

      <p className="helper-text">
        El ranking se guarda localmente en tu navegador por ahora.
      </p>
    </div>
  );
}