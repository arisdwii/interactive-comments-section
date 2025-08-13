// Automatically adjust the height of all <textarea> elements based on their content
export function autoHeightInput() {
  // Select all textarea elements on the page
  const textareas = document.querySelectorAll("textarea");

  textareas.forEach((textarea) => {
    // Listen for input event to detect content changes
    textarea.addEventListener("input", () => {
      // Reset height to auto to correctly calculate the scrollHeight
      textarea.style.height = "auto";

      // Set the height to match the content's scrollHeight
      textarea.style.height = `${textarea.scrollHeight}px`;
    });
  });
}
