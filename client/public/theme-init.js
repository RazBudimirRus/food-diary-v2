// Applies the saved theme before first paint. Kept as a separate file
// because the production CSP (script-src 'self') blocks inline scripts.
/* global window, document */
(function () {
  try {
    var saved = localStorage.getItem("food-diary-theme");
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (saved === "dark" || (!saved && prefersDark)) {
      document.documentElement.classList.add("dark");
    }
  } catch {
    // localStorage unavailable (private mode): fall back to the light theme
  }
})();
