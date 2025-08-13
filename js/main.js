import { getFromStorage, initStorageIfEmpty } from "./storage.js";
import { renderCommentItem, renderFormAddComment } from "./renderComment.js";
import { renderFormReply } from "./handleReply.js";
import { handleScore } from "./handleScore.js";
import { autoHeightInput } from "./utils.js";
import { handleDelete } from "./handleDelete.js";
import { handleCreate } from "./handleCreate.js";
import { handleEdit } from "./handleEdit.js";

const commentsContainer = document.querySelector(".comments-container");

// Load JSON data (from local file), initialize storage if needed, and render all comments and UI
async function fetchData() {
  try {
    const response = await fetch("data.json");
    const dataFromJSON = await response.json();

    // Initialize localStorage if it's empty
    initStorageIfEmpty(dataFromJSON);

    const { comments, currentUser } = getFromStorage();

    // Render comments and main UI
    renderAllComments(comments, currentUser);
    renderUI(currentUser);
  } catch (error) {
    console.error("Failed to fetch comments:", error);
  }
}

// Render all main comments and their replies
export function renderAllComments(comments, currentUser) {
  commentsContainer.innerHTML = "";

  comments.forEach((comment) => {
    const commentWrapper = document.createElement("div");
    commentWrapper.className = "comment-wrapper";

    // Render main comment
    const mainCommentEl = renderCommentItem(
      comment,
      false,
      comment.user.username === currentUser.username
    );
    commentWrapper.appendChild(mainCommentEl);

    // If there are replies, render them
    if (comment.replies?.length > 0) {
      const repliesContainer = document.createElement("div");
      repliesContainer.className = "comment-thread";

      comment.replies.forEach((reply) => {
        const replyEl = renderCommentItem(
          reply,
          true,
          reply.user.username === currentUser.username
        );
        repliesContainer.appendChild(replyEl);
      });

      commentWrapper.appendChild(repliesContainer);
    }

    commentsContainer.appendChild(commentWrapper);
  });
}

// Render the main comment input form and initialize UI event handlers
export function renderUI(currentUser) {
  // Add the new comment form at the bottom
  commentsContainer.appendChild(renderFormAddComment(currentUser));

  // Attach behavior for textarea resizing and comment interactions
  autoHeightInput();
  renderFormReply(currentUser);
  handleScore();
  handleDelete();
  handleCreate();
  handleEdit();
}

// Start the app
fetchData();
