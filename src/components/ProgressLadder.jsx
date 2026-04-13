export default function ProgressLadder({ questions, currentQuestionIndex, correctCount, hasStarted, gameFinished }) {
  const reversed = [...questions].reverse();

  return (
    <aside className="panel side-panel">
      <h3 className="ladder-title">Escalera</h3>

      <div className="ladder-list">
        {reversed.map((question, reverseIndex) => {
          const originalIndex = questions.length - 1 - reverseIndex;

          const isActive =
            hasStarted &&
            !gameFinished &&
            originalIndex === currentQuestionIndex;

          const isCleared = originalIndex < correctCount;

          let className = "ladder-item";
          if (isActive) className += " active";
          else if (isCleared) className += " cleared";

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