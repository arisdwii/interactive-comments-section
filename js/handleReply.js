import { renderFormAddComment } from "./renderComment.js";
import { autoHeightInput } from "./utils.js";
import { getFromStorage, saveToStorage } from "./storage.js";
import { renderAllComments, renderUI } from "./main.js";
import { handleDelete } from "./handleDelete.js";
import { handleEdit } from "./handleEdit.js";

export function renderFormReply(currentUser) {
  const btnReplys = document.querySelectorAll(".comment-reply-btn");

  btnReplys.forEach((btn) => {
    btn.addEventListener("click", () => {
      const article = btn.closest("article");
      const nextEl = article.nextElementSibling;
      const replyingTo = btn.dataset.username;
      const parentId = Number(article.dataset.id); // parent comment/reply ID

      // Avoid creating duplicate reply form
      if (nextEl?.classList.contains("reply-form")) return;

      const replyForm = renderFormAddComment(currentUser, true);
      replyForm.classList.add("reply-form");
      article.insertAdjacentElement("afterend", replyForm);

      const textarea = replyForm.querySelector("textarea");
      textarea.value = `@${replyingTo} `;
      textarea.focus();
      autoHeightInput();

      // Cancel reply on click outside
      document.addEventListener("click", function handleOutsideClick(e) {
        if (replyForm.contains(e.target) || btn.contains(e.target)) return;
        replyForm.remove();
        document.removeEventListener("click", handleOutsideClick);
      });

      // Handle submit reply
      replyForm.addEventListener("submit", (e) => {
        e.preventDefault();
        let rawText = textarea.value.trim();
        if (!rawText) return;

        const replyingToUsername = btn.dataset.username;

        // Remove leading @mention from textarea input
        if (rawText.startsWith(`@${replyingToUsername}`)) {
          rawText = rawText.replace(`@${replyingToUsername}`, "").trim();
        }

        const data = getFromStorage();
        const { comments } = data;

        const newReply = {
          id: Date.now(),
          content: rawText, // store without mention
          createdAt: "now",
          score: 0,
          replyingTo: replyingToUsername, // store separately
          user: currentUser,
          replies: [],
        };

        const updatedComments = comments.map((comment) => {
          if (comment.id === parentId) {
            return { ...comment, replies: [...comment.replies, newReply] };
          }
          const updatedReplies = comment.replies.map((reply) => {
            if (reply.id === parentId) {
              return { ...reply, replies: [...reply.replies, newReply] };
            }
            return reply;
          });
          return { ...comment, replies: updatedReplies };
        });

        saveToStorage({ ...data, comments: updatedComments });
        const container = document.querySelector(".comments-container");
        container.innerHTML = "";
        renderAllComments(updatedComments, currentUser);
        renderUI(currentUser);
        handleDelete();
        handleEdit();
        renderFormReply(currentUser);
      });
    });
  });
}
