export default function QuestionCard({ question, currentQuestionIndex, totalQuestions, playerName }) {
  return (
    <>
      <div className="question-meta">
        <span>Jugador: {playerName}</span>
        <span>Dificultad: {question.difficulty}</span>
      </div>

      <div className="question-card">
        <div className="question-number">
          Pregunta {currentQuestionIndex + 1} de {totalQuestions}
        </div>

        <h2 className="question-text">{question.question}</h2>
      </div>
    </>
  );
}