// Renders the form for adding or replying to a comment
export function renderFormAddComment(currentUser, isReply = false) {
  const form = document.createElement("form");
  form.className = "comment-form";

  form.innerHTML = `
    <img 
      src="${currentUser.image.webp}" 
      alt="${currentUser.username}" 
      class="comment-form-avatar" 
      draggable="false"
    >
    <textarea 
      name="reply-msg" 
      class="comment-form-textarea" 
      placeholder="Add a comment..."
    ></textarea>
    <button type="submit" class="comment-form-submit">
      ${isReply ? "REPLY" : "SEND"}
    </button>
  `;

  return form;
}

// Renders a single comment or reply item
export function renderCommentItem(
  item,
  isReply = false,
  isCurrentUser = false
) {
  const article = document.createElement("article");
  article.className = `comment ${isCurrentUser ? "comment-own" : ""}`;
  article.dataset.id = item.id;

  // Action buttons (reply, edit, delete)
  const actions = isCurrentUser
    ? `
      <div class="comment-actions">
        <button class="comment-delete" data-id="${item.id}">Delete</button>
        <button class="comment-edit" data-id="${item.id}">Edit</button>
      </div>
    `
    : `
      <button class="comment-reply-btn" data-username="${item.user.username}">Reply</button>
    `;

  // Build the comment structure
  article.innerHTML = `
    <header class="comment-header">
      <img 
        src="${item.user.image.webp}" 
        alt="${item.user.username}" 
        class="comment-avatar" 
        draggable="false"
      >
      <h3 class="comment-user">${item.user.username}</h3>
      ${isCurrentUser ? '<span class="comment-tag">you</span>' : ""}
      <p class="comment-time">${item.createdAt}</p>
    </header>

    ${actions}

    <p class="comment-content">
      ${isReply ? `<span>@${item.replyingTo}</span>` : ""} ${item.content}
    </p>

    <div class="comment-score">
      <button class="score-plus" data-id="${item.id}"></button>
      <p class="score-number" data-id="${item.id}">${item.score}</p>
      <button class="score-minus" data-id="${item.id}"></button>
    </div>
  `;

  return article;
}
