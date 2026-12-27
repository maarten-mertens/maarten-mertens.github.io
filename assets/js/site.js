(function () {
  const root = document.documentElement;
  const toggle = document.querySelector(".theme-toggle");
  const storageKey = "academic-inspired-theme";

  function applyTheme(theme) {
    root.dataset.theme = theme;
    if (toggle) {
      const dark = theme === "dark";
      toggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
      toggle.querySelector(".theme-toggle-icon").textContent = dark ? "☀" : "☾";
      toggle.querySelector(".theme-toggle-label").textContent = dark ? "Light" : "Dark";
    }
  }

  let savedTheme = null;
  try { savedTheme = localStorage.getItem(storageKey); } catch (e) {}
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

  if (toggle) {
    toggle.addEventListener("click", function () {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem(storageKey, next); } catch (e) {}
    });
  }

  const search = document.getElementById("post-search");
  const list = document.getElementById("post-list");
  if (search && list) {
    const posts = Array.from(list.querySelectorAll(".post-preview"));
    const status = document.querySelector(".search-status");
    const empty = list.querySelector(".search-empty");
    search.addEventListener("input", function () {
      const query = search.value.trim().toLocaleLowerCase();
      let visible = 0;
      posts.forEach(function (post) {
        const haystack = (post.dataset.search || post.textContent).toLocaleLowerCase();
        const match = !query || haystack.includes(query);
        post.hidden = !match;
        if (match) visible++;
      });
      if (empty) empty.hidden = visible !== 0;
      if (status) status.textContent = query ? visible + (visible === 1 ? " article found" : " articles found") : "";
    });
  }
})();
