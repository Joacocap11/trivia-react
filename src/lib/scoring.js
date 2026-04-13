export function calculateTotalScore(answers, questions) {
  return answers.reduce((total, answerIndex, questionIndex) => {
    const question = questions[questionIndex];

    if (!question) return total;

    const isCorrect = answerIndex === question.correctAnswer;
    return isCorrect ? total + question.points : total;
  }, 0);
}

export function countCorrectAnswers(answers, questions) {
  return answers.reduce((count, answerIndex, questionIndex) => {
    const question = questions[questionIndex];
    if (!question) return count;
    return answerIndex === question.correctAnswer ? count + 1 : count;
  }, 0);
}