import { expect, test } from "@playwright/test";

test("the static build renders and navigates to About", async ({ page, baseURL }) => {
  const errors: string[] = [];
  const assets = new Map<string, boolean[]>();
  page.on("pageerror", (error) => errors.push(error.message));
  const recordAsset = (request: import("@playwright/test").Request, ok: boolean) => {
    if (!request.url().startsWith(`${baseURL}/`)) return;
    const type = request.resourceType();
    if (type !== "script" && type !== "stylesheet") return;
    assets.set(type, [...(assets.get(type) ?? []), ok]);
  };
  page.on("response", (response) => recordAsset(response.request(), response.ok()));
  page.on("requestfailed", (request) => recordAsset(request, false));

  await page.goto("/");
  await expect(page.locator(".home__right__intro")).toContainText(/Aayush Musyaju/i);
  await expect(page.locator(".home__left__profile")).toBeVisible();
  expect(assets.get("script")).toContain(true);
  expect(assets.get("stylesheet")).toContain(true);
  expect([...assets.values()].flat()).not.toContain(false);

  await page.getByRole("link", { name: "About", exact: true }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.getByRole("heading", { name: "About", exact: true })).toBeVisible();
  expect(errors).toEqual([]);
});

test("Projects loads repository and language data", async ({ page }) => {
  const profile = "https://api.github.com/users/aayush-musyaju/repos";
  const languages = "https://api.github.com/repos/aayush-musyaju/example-project/languages";
  await page.route(profile, (route) => route.fulfill({ json: [{
    name: "example-project",
    description: "Deterministic project fixture",
    html_url: "https://github.com/aayush-musyaju/example-project",
    languages_url: languages,
    homepage: null,
    has_pages: false,
    fork: false,
  }] }));
  await page.route(languages, (route) => route.fulfill({ json: { TypeScript: 100 } }));

  await page.goto("/");
  const languageResponse = page.waitForResponse(languages);
  await page.getByRole("link", { name: "Projects", exact: true }).click();
  await expect(page).toHaveURL(/\/projects$/);
  await expect(page.getByText("Deterministic project fixture")).toBeVisible();
  expect((await languageResponse).ok()).toBe(true);
});
