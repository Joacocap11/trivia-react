import { formatTime } from "../lib/utils";

export default function Leaderboard({ scores }) {
  return (
    <div className="leaderboard">
      <h3>Ranking local</h3>

      {scores.length === 0 ? (
        <p className="leaderboard-empty">Todavía no hay partidas guardadas.</p>
      ) : (
        <table className="leaderboard-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Jugador</th>
              <th>Puntaje</th>
              <th>Aciertos</th>
              <th>Tiempo</th>
            </tr>
          </thead>
          <tbody>
            {scores.map((entry, index) => (
              <tr key={entry.id}>
                <td>{index + 1}</td>
                <td>{entry.playerName}</td>
                <td>{entry.score}</td>
                <td>{entry.correctAnswers}</td>
                <td>{formatTime(entry.durationSeconds)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}