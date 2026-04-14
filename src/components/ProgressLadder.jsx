export default function ProgressLadder({
  questions,
  currentQuestionIndex,
  answers,
  hasStarted,
  gameFinished,
}) {
  const reversed = [...questions].reverse();

  function getItemState(originalIndex, question) {
    const answer = answers[originalIndex];
    const wasAnswered = answer !== undefined;

    if (hasStarted && !gameFinished && originalIndex === currentQuestionIndex) {
      return "active";
    }

    if (!wasAnswered) {
      return "pending";
    }

    const isCorrect = answer === question.correctAnswer;
    return isCorrect ? "correct" : "wrong";
  }

  return (
    <aside className="panel side-panel">
      <h3 className="ladder-title">Escalera</h3>

      <div className="ladder-list">
        {reversed.map((question, reverseIndex) => {
          const originalIndex = questions.length - 1 - reverseIndex;
          const state = getItemState(originalIndex, question);

          let className = "ladder-item";

          if (state === "active") className += " active";
          if (state === "correct") className += " cleared";
          if (state === "wrong") className += " wrong";

          return (
            <div key={question.id} className={className}>
              <span>{originalIndex + 1}</span>
              <span>{question.points} pts</span>
            </div>
          );
        })}
      </div>
    </aside>
  );
}