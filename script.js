const profileCard = document.querySelector("#profile-card");
const repositoriesGrid = document.querySelector("#repositories-grid");
const currentYear = document.querySelector("#current-year");
const themeToggle = document.querySelector("#theme-toggle");
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const githubUsername = "todorovateodora";
const githubApiUrl = `https://api.github.com/users/${githubUsername}`;
const repositoriesApiUrl =
  `${githubApiUrl}/repos?sort=updated&direction=desc&per_page=6&type=owner`;
const contactEmail = "teodora.todorova89@gmail.com";

currentYear.textContent = new Date().getFullYear();

function getPreferredTheme() {
  const storedTheme = localStorage.getItem("portfolio-theme");

  if (storedTheme === "light" || storedTheme === "dark") {
    return storedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

function applyTheme(theme) {
  const isLight = theme === "light";

  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute("aria-pressed", String(isLight));
  themeToggle.setAttribute(
    "aria-label",
    isLight ? "Включи тъмна тема" : "Включи светла тема",
  );
  themeToggle.querySelector("span").textContent = isLight ? "☾" : "☀";
}

applyTheme(getPreferredTheme());

themeToggle.addEventListener("click", () => {
  const nextTheme =
    document.documentElement.dataset.theme === "light" ? "dark" : "light";

  localStorage.setItem("portfolio-theme", nextTheme);
  applyTheme(nextTheme);
});

function escapeHtml(value) {
  const element = document.createElement("div");
  element.textContent = String(value);
  return element.innerHTML;
}

async function fetchJson(url) {
  const response = await fetch(url, {
    headers: {
      Accept: "application/vnd.github+json",
    },
  });

  if (!response.ok) {
    throw new Error(`GitHub API върна грешка ${response.status}.`);
  }

  return response.json();
}

function showProfile(profile) {
  const name = escapeHtml(profile.name || profile.login);
  const login = escapeHtml(profile.login);
  const bio = escapeHtml(profile.bio || "GitHub потребител и любител на технологиите.");
  const profileUrl = encodeURI(profile.html_url);
  const avatarUrl = encodeURI(profile.avatar_url);

  profileCard.innerHTML = `
    <article class="profile-content">
      <img
        class="profile-avatar"
        src="${avatarUrl}"
        alt="Профилна снимка на ${name}"
      >
      <div class="profile-details">
        <h3 class="profile-name">${name}</h3>
        <p class="profile-login">@${login}</p>
        <p class="profile-bio">${bio}</p>

        <div class="stats" aria-label="GitHub статистика">
          <div class="stat">
            <strong>${profile.public_repos}</strong>
            <span>Хранилища</span>
          </div>
          <div class="stat">
            <strong>${profile.followers}</strong>
            <span>Последователи</span>
          </div>
          <div class="stat">
            <strong>${profile.following}</strong>
            <span>Следва</span>
          </div>
        </div>

        <a
          class="button"
          href="${profileUrl}"
          target="_blank"
          rel="noopener noreferrer"
        >
          Отвори GitHub профила
        </a>
      </div>
    </article>
  `;

  profileCard.setAttribute("aria-busy", "false");
}

function showError(message) {
  profileCard.innerHTML = `
    <div class="error-state" role="alert">
      <h3>Данните не могат да бъдат заредени</h3>
      <p>${escapeHtml(message)}</p>
      <button class="button" id="retry-button" type="button">
        Опитай отново
      </button>
    </div>
  `;

  profileCard.setAttribute("aria-busy", "false");
  document.querySelector("#retry-button").addEventListener("click", loadProfile);
}

async function loadProfile() {
  profileCard.setAttribute("aria-busy", "true");
  profileCard.innerHTML = `
    <div class="loading">
      <span class="spinner" aria-hidden="true"></span>
      <p>Зареждане на профила...</p>
    </div>
  `;

  try {
    const profile = await fetchJson(githubApiUrl);
    showProfile(profile);
  } catch (error) {
    console.error("Грешка при зареждане на GitHub профила:", error);
    showError(
      "Провери интернет връзката си или опитай отново след малко.",
    );
  }
}

function showRepositories(repositories) {
  if (repositories.length === 0) {
    repositoriesGrid.innerHTML = `
      <div class="error-state">
        <h3>Все още няма публични проекти</h3>
        <p>Когато бъде публикуван проект, той ще се появи тук автоматично.</p>
      </div>
    `;
  } else {
    repositoriesGrid.innerHTML = repositories
      .map((repository) => {
        const name = escapeHtml(repository.name);
        const description = escapeHtml(
          repository.description || "Няма добавено описание.",
        );
        const language = escapeHtml(repository.language || "Други");
        const url = encodeURI(repository.html_url);

        return `
          <article class="repository-card">
            <h3>${name}</h3>
            <p class="repository-description">${description}</p>
            <div class="repository-meta">
              <span>${language}</span>
              <span>★ ${repository.stargazers_count}</span>
              <span>⑂ ${repository.forks_count}</span>
            </div>
            <a
              class="repository-link"
              href="${url}"
              target="_blank"
              rel="noopener noreferrer"
            >
              Виж проекта →
            </a>
          </article>
        `;
      })
      .join("");
  }

  repositoriesGrid.setAttribute("aria-busy", "false");
}

function showRepositoriesError(message) {
  repositoriesGrid.innerHTML = `
    <div class="error-state" role="alert">
      <h3>Проектите не могат да бъдат заредени</h3>
      <p>${escapeHtml(message)}</p>
      <button class="button" id="repositories-retry-button" type="button">
        Опитай отново
      </button>
    </div>
  `;

  repositoriesGrid.setAttribute("aria-busy", "false");
  document
    .querySelector("#repositories-retry-button")
    .addEventListener("click", loadRepositories);
}

async function loadRepositories() {
  repositoriesGrid.setAttribute("aria-busy", "true");
  repositoriesGrid.innerHTML = `
    <div class="loading repositories-loading">
      <span class="spinner" aria-hidden="true"></span>
      <p>Зареждане на проектите...</p>
    </div>
  `;

  try {
    const repositories = await fetchJson(repositoriesApiUrl);
    showRepositories(repositories);
  } catch (error) {
    console.error("Грешка при зареждане на GitHub проектите:", error);
    showRepositoriesError(
      "Провери интернет връзката си или опитай отново след малко.",
    );
  }
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    return;
  }

  const formData = new FormData(contactForm);
  const name = formData.get("name").trim();
  const email = formData.get("email").trim();
  const message = formData.get("message").trim();
  const subject = encodeURIComponent(`Съобщение от портфолиото — ${name}`);
  const body = encodeURIComponent(
    `Име: ${name}\nИмейл за отговор: ${email}\n\n${message}`,
  );
  const mailLink = document.createElement("a");

  mailLink.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  formStatus.textContent = "Отварям приложението ти за електронна поща...";
  mailLink.click();
});

loadProfile();
loadRepositories();
