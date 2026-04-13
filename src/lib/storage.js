const STORAGE_KEY = "cuanto-sabes-de-joaquin-scores";

export function getScores() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveScore(scoreEntry) {
  const currentScores = getScores();
  const updatedScores = [...currentScores, scoreEntry];

  updatedScores.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (b.correctAnswers !== a.correctAnswers) return b.correctAnswers - a.correctAnswers;
    return a.durationSeconds - b.durationSeconds;
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedScores));
  return updatedScores;
}

export function clearScores() {
  localStorage.removeItem(STORAGE_KEY);
}