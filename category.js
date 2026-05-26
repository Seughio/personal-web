const categories = [
  {
    key: "project",
    name: "项目",
    description: "这里收纳作品、练习和正在推进的想法。"
  },
  {
    key: "article",
    name: "文章",
    description: "这里收纳长一点的思考、整理和输出。"
  },
  {
    key: "note",
    name: "随记",
    description: "这里收纳日常片段、灵感和短句。"
  },
  {
    key: "photo",
    name: "摄影",
    description: "这里收纳照片、地点、光线和画面记忆。"
  },
  {
    key: "travel",
    name: "游记",
    description: "这里收纳路线、城市、风景和路上的细节。"
  },
  {
    key: "book",
    name: "书评",
    description: "这里收纳读过的书、摘记和读后想法。"
  }
];

const params = new URLSearchParams(window.location.search);
const typeKey = params.get("type");
const currentCategory = categories.find(function(category) {
  return category.key === typeKey;
});

const categoryMenu = document.querySelector("#category-menu");
const categoryTitle = document.querySelector("#category-title");
const categoryIntro = document.querySelector("#category-intro");
const categorySearch = document.querySelector("#category-search");
const categoryList = document.querySelector("#category-list");

function countItemsByType(typeName) {
  return recentItems.filter(function(item) {
    return item.type === typeName;
  }).length;
}

function renderCategoryMenu() {
  categoryMenu.innerHTML = categories.map(function(category) {
    const activeClass = category.key === typeKey ? " active" : "";
    const count = countItemsByType(category.name);

    return `
      <a class="category-menu-link${activeClass}" href="category.html?type=${category.key}">
        <span>${category.name}</span>
        <strong>${count}</strong>
      </a>
    `;
  }).join("");
}

function createTagHtml(tags) {
  return tags.map(function(tag) {
    return `<span class="tag">${tag}</span>`;
  }).join("");
}

function createItemHtml(item) {
  return `
    <a class="content-link" href="detail.html?id=${item.id}">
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

function itemMatchesSearch(item, keyword) {
  const searchText = [
    item.title,
    item.summary,
    item.tags.join(" ")
  ].join(" ");

  return searchText.includes(keyword);
}

function renderCategoryItems() {
  if (!currentCategory) {
    categoryTitle.textContent = "分类不存在";
    categoryIntro.textContent = "没有找到这个分类，请返回首页重新选择。";
    categoryList.innerHTML = `<p class="empty-message">分类不存在。</p>`;
    return;
  }

  const keyword = categorySearch.value.trim();
  const categoryItems = recentItems.filter(function(item) {
    return item.type === currentCategory.name;
  });
  const filteredItems = keyword === ""
    ? categoryItems
    : categoryItems.filter(function(item) {
      return itemMatchesSearch(item, keyword);
    });

  categoryTitle.textContent = currentCategory.name;
  categoryIntro.textContent = currentCategory.description;
  document.title = currentCategory.name + " - 个人小收集屋";

  if (filteredItems.length === 0) {
    categoryList.innerHTML = `<p class="empty-message">没有找到符合条件的内容。</p>`;
    return;
  }

  categoryList.innerHTML = filteredItems.map(createItemHtml).join("");
}

categorySearch.addEventListener("input", function() {
  renderCategoryItems();
});

renderCategoryMenu();
renderCategoryItems();
