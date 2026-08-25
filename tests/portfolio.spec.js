const { test, expect } = require("@playwright/test");

const profile = {
  name: "Teodora Todorova",
  login: "todorovateodora",
  bio: "QA specialist and web learner",
  html_url: "https://github.com/todorovateodora",
  avatar_url: "https://avatars.githubusercontent.com/u/1",
  public_repos: 4,
  followers: 10,
  following: 3,
};

const repositories = [
  {
    name: "portfolio-live-data",
    description: "Responsive portfolio with live GitHub data",
    language: "JavaScript",
    html_url: "https://github.com/todorovateodora/portfolio-live-data",
    stargazers_count: 2,
    forks_count: 1,
  },
  {
    name: "testing-notes",
    description: null,
    language: null,
    html_url: "https://github.com/todorovateodora/testing-notes",
    stargazers_count: 0,
    forks_count: 0,
  },
];

async function mockGithubApi(page, options = {}) {
  await page.route("**/users/todorovateodora/repos?**", async (route) => {
    if (options.repositoriesError) {
      await route.fulfill({ status: 500, json: { message: "Server error" } });
      return;
    }

    await route.fulfill({ status: 200, json: repositories });
  });

  await page.route("https://api.github.com/users/todorovateodora", async (route) => {
    if (options.profileError) {
      await route.fulfill({ status: 503, json: { message: "Unavailable" } });
      return;
    }

    await route.fulfill({ status: 200, json: profile });
  });
}

test.beforeEach(async ({ page }) => {
  await mockGithubApi(page);
});

test("shows the profile and recent repositories without horizontal overflow", async ({
  page,
}) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: "Teodora Todorova" })).toBeVisible();
  await expect(page.locator(".repository-card")).toHaveCount(2);
  await expect(page.getByRole("heading", { name: "portfolio-live-data" })).toBeVisible();

  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );
  expect(hasHorizontalOverflow).toBe(false);
});

test("persists the selected color theme", async ({ page }) => {
  await page.goto("/");

  const initialTheme = await page.locator("html").getAttribute("data-theme");
  await page.locator("#theme-toggle").click();
  const selectedTheme = initialTheme === "light" ? "dark" : "light";

  await expect(page.locator("html")).toHaveAttribute("data-theme", selectedTheme);
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", selectedTheme);
});

test("builds a mail message from the contact form", async ({ page }) => {
  await page.addInitScript(() => {
    const originalClick = HTMLAnchorElement.prototype.click;

    HTMLAnchorElement.prototype.click = function click() {
      if (this.protocol === "mailto:") {
        window.contactMailto = this.href;
        return;
      }

      originalClick.call(this);
    };
  });

  await page.goto("/");
  await page.locator("#contact-name").fill("Иван Иванов");
  await page.locator("#contact-email").fill("ivan@example.com");
  await page.locator("#contact-message").fill("Здравейте, имам идея за проект.");
  await page.getByRole("button", { name: "Изпрати съобщение" }).click();

  await expect(page.locator("#form-status")).toContainText("Отварям приложението");
  const mailto = await page.evaluate(() => window.contactMailto);
  expect(mailto).toContain("mailto:teodora.todorova89@gmail.com");
  expect(decodeURIComponent(mailto)).toContain("ivan@example.com");
});

test("shows retry actions when both GitHub API requests fail", async ({ page }) => {
  await page.unrouteAll();
  await mockGithubApi(page, {
    profileError: true,
    repositoriesError: true,
  });
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: "Данните не могат да бъдат заредени" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Проектите не могат да бъдат заредени" }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Опитай отново" })).toHaveCount(2);
});
