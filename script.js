const profileCard = document.querySelector("#profile-card");
const currentYear = document.querySelector("#current-year");
const githubUsername = "todorovateodora";
const githubApiUrl = `https://api.github.com/users/${githubUsername}`;

currentYear.textContent = new Date().getFullYear();

function escapeHtml(value) {
  const element = document.createElement("div");
  element.textContent = value;
  return element.innerHTML;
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
    const response = await fetch(githubApiUrl, {
      headers: {
        Accept: "application/vnd.github+json",
      },
    });

    if (!response.ok) {
      throw new Error(`GitHub API върна грешка ${response.status}.`);
    }

    const profile = await response.json();
    showProfile(profile);
  } catch (error) {
    console.error("Грешка при зареждане на GitHub профила:", error);
    showError(
      "Провери интернет връзката си или опитай отново след малко.",
    );
  }
}

loadProfile();
