// Profile Card JavaScript
// Updates the current time display in milliseconds

const timeElement = document.querySelector('[data-testid="test-user-time"]');

/**
 * Updates the time display with current epoch time in milliseconds
 */
function updateTime() {
  const now = Date.now();
  timeElement.textContent = now.toString();
}

/**
 * Initializes the profile card functionality
 */
function init() {
  // Set initial time
  updateTime();

  // Update time every 500ms for smooth updates
  setInterval(updateTime, 500);
}

// Initialize when DOM is loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
