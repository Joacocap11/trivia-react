import { getAnswerLetter } from "../lib/utils";

export default function AnswerOptions({
  question,
  selectedAnswer,
  isLocked,
  onAnswerSelect,
}) {
  function getButtonClass(index) {
    if (!isLocked) return "answer-btn";

    if (index === question.correctAnswer) {
      return "answer-btn answer-correct";
    }

    if (index === selectedAnswer) {
      return "answer-btn answer-wrong";
    }

    return "answer-btn answer-muted";
  }

  return (
    <div className="answers-grid">
      {question.options.map((option, index) => (
        <button
          key={index}
          className={getButtonClass(index)}
          disabled={isLocked}
          onClick={() => onAnswerSelect(index)}
        >
          <span className="answer-letter">{getAnswerLetter(index)}.</span>
          {option}
        </button>
      ))}
    </div>
  );
}