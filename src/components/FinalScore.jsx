import Leaderboard from "./Leaderboard";
import { formatTime } from "../lib/utils";

export default function FinalScore({
  playerName,
  score,
  correctAnswers,
  totalQuestions,
  durationSeconds,
  scores,
  onRestart,
  onClearRanking,
}) {
  return (
    <div className="center-block">
      <div className="final-title">Partida terminada</div>

      <p className="final-text">
        {playerName}, completaste las <strong>{totalQuestions}</strong> preguntas.
      </p>

      <p className="final-text">
        Puntaje final: <strong>{score}</strong>
      </p>

      <p className="final-text">
        Aciertos: <strong>{correctAnswers}</strong> / {totalQuestions}
      </p>

      <p className="final-text">
        Tiempo total: <strong>{formatTime(durationSeconds)}</strong>
      </p>

      <div className="final-actions">
        <button className="button button-secondary" onClick={onRestart}>
          Jugar de nuevo
        </button>

        <button className="button button-ghost" onClick={onClearRanking}>
          Borrar ranking local
        </button>
      </div>

      <Leaderboard scores={scores} />
    </div>
  );
}