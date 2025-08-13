import { getFromStorage, saveToStorage } from "./storage.js";
import { renderAllComments, renderUI } from "./main.js";

// Handles delete button clicks for comments and replies
export function handleDelete() {
  const deleteButtons = document.querySelectorAll(".comment-delete");

  deleteButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.id);
      if (!id) return;

      const data = getFromStorage();
      const { comments, currentUser } = data;

      // Determine if the comment to delete is a top-level comment
      const isTopLevel = comments.some(
        (comment) =>
          comment.id === id && comment.user.username === currentUser.username
      );

      // Filter the comment/reply from the data
      const updatedComments = isTopLevel
        ? deleteTopLevelComment(comments, id, currentUser.username)
        : deleteReply(comments, id, currentUser.username);

      // Save updated data and re-render UI
      saveToStorage({ ...data, comments: updatedComments });
      renderAllComments(updatedComments, currentUser);
      renderUI(currentUser);
    });
  });
}

// Delete a top-level comment based on ID and username
function deleteTopLevelComment(comments, id, username) {
  return comments.filter(
    (comment) => !(comment.id === id && comment.user.username === username)
  );
}

// Delete a reply from any comment thread
function deleteReply(comments, id, username) {
  return comments.map((comment) => {
    const filteredReplies = comment.replies.filter(
      (comment) => !(comment.id === id && comment.user.username === username)
    );
    return { ...comment, replies: filteredReplies };
  });
}
