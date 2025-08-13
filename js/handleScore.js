// Handles the upvote and downvote (score) buttons
// Updates the score value in the DOM based on the button clicked
export function handleScore() {
  const plusButtons = document.querySelectorAll(".score-plus");
  const minusButtons = document.querySelectorAll(".score-minus");

  plusButtons.forEach((btn) => {
    btn.addEventListener("click", () => updateScore(btn.dataset.id, 1));
  });

  minusButtons.forEach((btn) => {
    btn.addEventListener("click", () => updateScore(btn.dataset.id, -1));
  });
}

// Update the score value for a given comment/reply ID
function updateScore(id, change) {
  const scoreEl = document.querySelector(`.score-number[data-id="${id}"]`);
  if (!scoreEl) return;

  const currentScore = Number(scoreEl.textContent);
  const newScore = Math.max(currentScore + change, 0); // Prevent negative scores
  scoreEl.textContent = newScore;
}
