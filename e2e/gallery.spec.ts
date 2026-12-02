import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("component interactions, dialog containment, Escape and restoration", async ({
  page,
}) => {
  await page.goto("./");
  const trigger = page.getByRole("button", {
    name: "Create workspace",
    exact: true,
  });
  await trigger.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Close dialog" }),
  ).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("button", { name: "Cancel" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(
    dialog.getByRole("button", { name: "Close dialog" }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await page.getByLabel("New workspace name").fill("Demo studio");
  await dialog.getByRole("button", { name: "Create example" }).click();
  await expect(page.getByText("Workspace created locally")).toBeVisible();
  await expect(trigger).toBeFocused();
  await page.getByRole("tab", { name: "Overview", exact: true }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(
    page.getByRole("tab", { name: "Accessibility", exact: true }),
  ).toBeFocused();
  await expect(page.getByRole("tabpanel")).toContainText(
    "Keyboard comes first",
  );
  await page.getByLabel("Loading state").check();
  await expect(
    page.getByRole("button", { name: "Save changes" }),
  ).toBeDisabled();
  await page.getByLabel("Loading state").uncheck();
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByText("1 actions triggered")).toBeVisible();
  await page.getByRole("button", { name: "Validate example" }).click();
  await expect(page.getByLabel("Workspace name", { exact: true })).toHaveAttribute(
    "aria-invalid",
    "true",
  );
});
for (const width of [375, 768, 1440])
  test(`responsive accessible gallery at ${width}`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("./");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Good interfaces",
    );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    expect(errors).toEqual([]);
    await page.screenshot({
      path: `docs/screenshots/gallery-${width}.png`,
      fullPage: true,
    });
  });
test("keyboard skip link and code examples", async ({ page }) => {
  await page.goto("./");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to components" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await page.locator("summary").first().click();
  await expect(page.locator("pre").first()).toContainText("<Button");
});
