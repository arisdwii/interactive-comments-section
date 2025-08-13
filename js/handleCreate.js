import { getFromStorage, saveToStorage } from "./storage.js";
import { renderAllComments, renderUI } from "./main.js";

// Handles new comment creation when the user submits the form
export function handleCreate() {
  const form = document.querySelector(".comment-form");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const textarea = form.querySelector("textarea");
    const content = textarea.value.trim();
    if (content === "") return;

    const data = getFromStorage();
    const { comments, currentUser } = data;

    // Build new comment object
    const newComment = {
      id: generateNewId(comments),
      content,
      createdAt: "Just now",
      score: 0,
      user: currentUser,
      replies: [],
    };

    // Update comments and save to storage
    const updatedComments = [...comments, newComment];
    saveToStorage({ ...data, comments: updatedComments });

    // Clear and re-render UI
    refreshUI(updatedComments, currentUser);

    // Clear input field
    textarea.value = "";
  });
}

// Generates a unique ID by collecting all existing comment and reply IDs
function generateNewId(comments) {
  const allIds = comments.flatMap((c) => [c.id, ...c.replies.map((r) => r.id)]);
  return Math.max(...allIds, 0) + 1;
}

// Clears and re-renders the entire comment UI
function refreshUI(comments, currentUser) {
  const container = document.querySelector(".comments-container");
  container.innerHTML = "";
  renderAllComments(comments, currentUser);
  renderUI(currentUser);
}
