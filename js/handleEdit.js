import { getFromStorage, saveToStorage } from "./storage.js";
import { renderAllComments, renderUI } from "./main.js";
import { handleDelete } from "./handleDelete.js";
import { autoHeightInput } from "./utils.js";

export function handleEdit() {
  const editButtons = document.querySelectorAll(".comment-edit");

  editButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const article = btn.closest("article");
      const contentEl = article.querySelector(".comment-content");

      // Extract mention (if any) from the comment
      const mentionEl = contentEl.querySelector("span");
      const mention = mentionEl ? mentionEl.textContent : "";

      // Get only the text after mention (plain comment text)
      const plainText =
        mentionEl && mentionEl.nextSibling
          ? mentionEl.nextSibling.textContent.trim()
          : contentEl.textContent.trim();

      // Create textarea for editing
      const textarea = document.createElement("textarea");
      textarea.className = "comment-edit-textarea";
      textarea.value = plainText;

      // Replace current content with textarea
      contentEl.replaceWith(textarea);

      // Auto-adjust textarea height
      requestAnimationFrame(() => {
        textarea.style.height = "auto";
        textarea.style.height = textarea.scrollHeight + "px";
      });
      autoHeightInput();

      // Create update button
      const updateBtn = document.createElement("button");
      updateBtn.className = "comment-update";
      updateBtn.textContent = "Update";

      // Mark the article as active edit mode
      article.classList.add("active");
      article.insertBefore(updateBtn, article.querySelector(".comment-score"));
      article.insertBefore(textarea, updateBtn);

      // Restore the original comment view (cancel edit)
      const restoreView = () => {
        const originalContent = document.createElement("p");
        originalContent.className = "comment-content";

        // If there was a mention, put it back
        if (mention) {
          const mentionSpan = document.createElement("span");
          mentionSpan.textContent = mention;
          originalContent.appendChild(mentionSpan);
          originalContent.append(` ${plainText}`);
        } else {
          originalContent.textContent = plainText;
        }

        textarea.replaceWith(originalContent);
        updateBtn.remove();
        article.classList.remove("active");
        document.removeEventListener("click", outsideClickListener);
      };

      // Detect click outside the current article
      const outsideClickListener = (e) => {
        if (!article.contains(e.target)) {
          restoreView();
        }
      };
      document.addEventListener("click", outsideClickListener);

      // Handle updating the comment content
      updateBtn.addEventListener("click", () => {
        const newText = textarea.value.trim();
        if (!newText) return;

        const id = Number(article.dataset.id);
        const data = getFromStorage();
        const { comments, currentUser } = data;

        const updatedComments = comments.map((comment) => {
          // Update main comment
          if (
            comment.id === id &&
            comment.user.username === currentUser.username
          ) {
            const originalMention = comment.content
              .split(" ")[0]
              .startsWith("@")
              ? comment.content.split(" ")[0]
              : null;

            return {
              ...comment,
              content: originalMention
                ? `${originalMention} ${newText}`
                : newText,
            };
          }

          // Update replies
          const updatedReplies = comment.replies.map((reply) => {
            if (
              reply.id === id &&
              reply.user.username === currentUser.username
            ) {
              const originalMention = reply.content
                .split(" ")[0]
                .startsWith("@")
                ? reply.content.split(" ")[0]
                : null;

              return {
                ...reply,
                content: originalMention
                  ? `${originalMention} ${newText}`
                  : newText,
              };
            }
            return reply;
          });

          return { ...comment, replies: updatedReplies };
        });

        // Save and re-render
        saveToStorage({ ...data, comments: updatedComments });
        const container = document.querySelector(".comments-container");
        container.innerHTML = "";
        renderAllComments(updatedComments, currentUser);
        renderUI(currentUser);
        handleDelete();
        document.removeEventListener("click", outsideClickListener);
      });
    });
  });
}
