const recentList = document.querySelector("#recent-list");
const themeToggle = document.querySelector("#theme-toggle");
const themeStorageKey = "personal-collection-theme";
const scrollStorageKey = "personal-collection-scroll-y";

function createTagHtml(tags) {
  return tags.map(function(tag) {
    return `<span class="tag">${tag}</span>`;
  }).join("");
}

function createItemHtml(item) {
  return `
    <a class="content-link" href="detail.html?id=${item.id}" data-save-scroll="true">
      <article class="content-card">
        <div class="content-meta">
          <span class="type">${item.type}</span>
          <time datetime="${item.date}">${item.date}</time>
        </div>
        <h3>${item.title}</h3>
        <p class="summary">${item.summary}</p>
        <div class="tag-list">
          ${createTagHtml(item.tags)}
        </div>
      </article>
    </a>
  `;
}

function renderRecentItems() {
  const latestItems = recentItems.slice(0, 3);

  if (latestItems.length === 0) {
    recentList.innerHTML = `<p class="empty-message">还没有放入内容。</p>`;
    return;
  }

  recentList.innerHTML = latestItems.map(createItemHtml).join("");
}

recentList.addEventListener("click", function(event) {
  const contentLink = event.target.closest("[data-save-scroll]");

  if (contentLink) {
    sessionStorage.setItem(scrollStorageKey, window.scrollY);
  }
});

function setTheme(theme) {
  const isDarkMode = theme === "dark";

  document.documentElement.classList.toggle("dark-mode", isDarkMode);

  if (isDarkMode) {
    themeToggle.textContent = "浅色模式";
  } else {
    themeToggle.textContent = "深色模式";
  }
}

const savedTheme = localStorage.getItem(themeStorageKey) || "light";

setTheme(savedTheme);

themeToggle.addEventListener("click", function() {
  const nextTheme = document.documentElement.classList.contains("dark-mode") ? "light" : "dark";

  localStorage.setItem(themeStorageKey, nextTheme);
  setTheme(nextTheme);
});

renderRecentItems();

const pageParams = new URLSearchParams(window.location.search);

if (pageParams.get("restoreScroll") === "1") {
  const savedScrollY = sessionStorage.getItem(scrollStorageKey);

  if (savedScrollY !== null) {
    window.scrollTo(0, Number(savedScrollY));
    sessionStorage.removeItem(scrollStorageKey);
  }
}
