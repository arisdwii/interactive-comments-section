const STORAGE_KEY = "interactive_comments_data";

// Save data to localStorage
export function saveToStorage(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// Retrieve data from localStorage
export function getFromStorage() {
  const rawData = localStorage.getItem(STORAGE_KEY);
  return rawData ? JSON.parse(rawData) : null;
}

// Initialize storage with default data if it's empty
export function initStorageIfEmpty(defaultData) {
  if (!localStorage.getItem(STORAGE_KEY)) {
    saveToStorage(defaultData);
  }
}
