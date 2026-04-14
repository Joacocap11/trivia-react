import { useEffect, useMemo, useState } from "react";
import AnswerOptions from "./components/AnswerOptions";
import FinalScore from "./components/FinalScore";
import ProgressLadder from "./components/ProgressLadder";
import QuestionCard from "./components/QuestionCard";
import StartScreen from "./components/StartScreen";
import { questions } from "./data/questions";
import { countCorrectAnswers, calculateTotalScore } from "./lib/scoring";
import { clearScores, getScores, saveScore } from "./lib/storage";

export default function App() {
  const [hasStarted, setHasStarted] = useState(false);
  const [playerName, setPlayerName] = useState("");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isLocked, setIsLocked] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [gameFinished, setGameFinished] = useState(false);
  const [scores, setScores] = useState(() => getScores());
  const [startTimestamp, setStartTimestamp] = useState(null);
  const [durationSeconds, setDurationSeconds] = useState(0);

  const currentQuestion = questions[currentQuestionIndex];

  const correctAnswers = useMemo(
    () => countCorrectAnswers(answers, questions),
    [answers]
  );

  const score = useMemo(
    () => calculateTotalScore(answers, questions),
    [answers]
  );

  useEffect(() => {
    if (!hasStarted || gameFinished || !startTimestamp) return;

    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTimestamp) / 1000);
      setDurationSeconds(elapsed);
    }, 1000);

    return () => clearInterval(interval);
  }, [hasStarted, gameFinished, startTimestamp]);

  function handleStart(name) {
    setPlayerName(name);
    setHasStarted(true);
    setStartTimestamp(Date.now());
    setDurationSeconds(0);
  }

  function handleAnswerSelect(answerIndex) {
    if (isLocked) return;

    setSelectedAnswer(answerIndex);
    setIsLocked(true);

    const updatedAnswers = [...answers];
    updatedAnswers[currentQuestionIndex] = answerIndex;
    setAnswers(updatedAnswers);
  }

  function handleNextQuestion() {
    if (!isLocked) return;

    const isLastQuestion = currentQuestionIndex === questions.length - 1;

    if (isLastQuestion) {
      const finalDuration = Math.floor((Date.now() - startTimestamp) / 1000);
      setDurationSeconds(finalDuration);
      setGameFinished(true);

      const finalCorrectAnswers = countCorrectAnswers(answers, questions);
      const finalScore = calculateTotalScore(answers, questions);

      const entry = {
        id: crypto.randomUUID(),
        playerName,
        score: finalScore,
        correctAnswers: finalCorrectAnswers,
        totalQuestions: questions.length,
        durationSeconds: finalDuration,
        playedAt: new Date().toISOString(),
      };

      const updatedRanking = saveScore(entry);
      setScores(updatedRanking);
      return;
    }

    setCurrentQuestionIndex((prev) => prev + 1);
    setSelectedAnswer(null);
    setIsLocked(false);
  }

  function handleRestart() {
    setHasStarted(false);
    setPlayerName("");
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setIsLocked(false);
    setAnswers([]);
    setGameFinished(false);
    setStartTimestamp(null);
    setDurationSeconds(0);
  }

  function handleClearRanking() {
    clearScores();
    setScores([]);
  }

  return (
    <div className="app-shell">
      <div className="layout">
        <main className="panel main-panel">
          <div className="header-row">
            <div>
              <h1 className="title">¿Cuanto Sabes de Joaquin?</h1>
              <p className="subtitle">
                Trivia estilo "Quien Quiere ser millonario" con 15 preguntas y ranking final.
              </p>
            </div>

            <div className="score-box">
              <div className="score-box-label">Puntaje actual</div>
              <div className="score-box-value">{score}</div>
            </div>
          </div>

          {!hasStarted ? (
            <StartScreen onStart={handleStart} />
          ) : gameFinished ? (
            <FinalScore
              playerName={playerName}
              score={score}
              correctAnswers={correctAnswers}
              totalQuestions={questions.length}
              durationSeconds={durationSeconds}
              scores={scores}
              onRestart={handleRestart}
              onClearRanking={handleClearRanking}
            />
          ) : (
            <>
              <QuestionCard
                question={currentQuestion}
                currentQuestionIndex={currentQuestionIndex}
                totalQuestions={questions.length}
                playerName={playerName}
              />

              <AnswerOptions
                question={currentQuestion}
                selectedAnswer={selectedAnswer}
                isLocked={isLocked}
                onAnswerSelect={handleAnswerSelect}
              />

              {isLocked && (
                <div style={{ marginTop: 20, display: "flex", justifyContent: "center" }}>
                  <button
                    className="button button-primary"
                    onClick={handleNextQuestion}
                  >
                    {currentQuestionIndex === questions.length - 1
                      ? "Ver resultado"
                      : "Siguiente pregunta"}
                  </button>
                </div>
              )}
            </>
          )}
        </main>

        <ProgressLadder
            questions={questions}
            currentQuestionIndex={currentQuestionIndex}
            answers={answers}
            hasStarted={hasStarted}
            gameFinished={gameFinished}
        />
      </div>
    </div>
  );
}