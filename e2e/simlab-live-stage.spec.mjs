import { expect, test } from "@playwright/test";

/* The simLAB scenes are a large 3D download: the page shows a still and starts
 * a scene only when the visitor asks for it. */
const lab = "https://lab.devpt.app";

const manifest = {
  schemaVersion: 1,
  case: { patient: { id: "patient-james-morgan" } },
  chapters: [
    { id: "meet", label: "Meet James", icon: "person" },
    { id: "reason", label: "Connect", icon: "link" },
  ],
  studyTools: [{ id: "joints", label: "Joint mechanics", cue: "" }],
};

async function open(page, ready) {
  await page.route(`${lab}/showcase/**`, (route) =>
    route.fulfill({
      contentType: "text/html",
      body: `<!doctype html><script>
        window.received = [];
        addEventListener("message", event => received.push(event.data));
        parent.postMessage(${JSON.stringify(ready)}, "*");
      </script>`,
    }),
  );
  await page.goto("/simlab/");
}

const scene = (page) =>
  page.frames().find((frame) => frame.url().startsWith(`${lab}/showcase/`));

const awake = (frame) =>
  frame.evaluate(() =>
    window.received.some(
      (message) =>
        message.type === "simlab-showcase-visibility" && message.visible,
    ),
  );

const prepared = (frame) =>
  frame.evaluate(() =>
    window.received.some((message) => message.type === "simlab-showcase-prepare"),
  );

const post = (frame, message) =>
  frame.evaluate((data) => parent.postMessage(data, "*"), message);

const ready = { type: "simlab-showcase-ready", manifest, reportsPatient: true };

test("the scene does not start until asked, and the still stays until the patient is up", async ({
  page,
}) => {
  await open(page, ready);
  const stage = page.locator(".native-gallery");
  await expect(page.locator("[data-live-showcase]")).toHaveCount(1);
  await expect(page.locator("[data-story-chapters] button")).toHaveCount(2);
  expect(await awake(scene(page))).toBe(false);

  await stage.locator("[data-live-start]").click();
  await expect(stage.locator("[data-live-status]")).toHaveText("Loading James…");
  await expect.poll(() => awake(scene(page))).toBe(true);
  await expect(stage.locator(".live-poster")).toHaveCount(1);
  await post(scene(page), {
    type: "simlab-showcase-patient",
    state: "ready",
  });
  await expect(stage.locator(".live-poster")).toHaveCount(0);
});

test("the first screen holds the start button and shows there is more below", async ({
  page,
}) => {
  await open(page, ready);
  await expect(page.locator("[data-story-chapters] button")).toHaveCount(2);
  const { width, height } = page.viewportSize();
  const start = await page.locator("[data-live-start]").boundingBox();
  expect(start.y + start.height).toBeLessThanOrEqual(height);
  // Beside the chapters on a wide page, the stage stops short of the fold.
  if (width > 1000 && height >= 690) {
    const labs = await page.locator("#labs-title").boundingBox();
    expect(labs.y + labs.height).toBeLessThanOrEqual(height);
  }
});

test("the page lists every chapter and lab before simLAB answers", async ({
  page,
}) => {
  await page.route(`${lab}/**`, (route) => route.abort());
  await page.goto("/simlab/");
  await expect(page.locator("[data-story-chapters] a")).toHaveCount(7);
  await expect(page.locator("[data-live-study-tools] a")).toHaveCount(8);
});

test("a chapter with no patient opens the tour without waiting for one", async ({
  page,
}) => {
  await open(page, ready);
  await page.locator('[data-story-chapters] [data-chapter="reason"]').click();
  await expect(page.locator(".native-gallery .live-poster")).toHaveCount(0);
  await expect.poll(() => awake(scene(page))).toBe(true);
});

test("a simLAB build that does not report the patient still opens", async ({
  page,
}) => {
  await open(page, { type: "simlab-showcase-ready", manifest });
  await page.getByRole("link", { name: "Watch James’s visit" }).click();
  await expect(page.locator(".native-gallery .live-poster")).toHaveCount(0);
});

test("hovering or focusing the start button only prepares the scene", async ({
  page,
}) => {
  await open(page, ready);
  const stage = page.locator(".native-gallery");
  await expect(page.locator("[data-story-chapters] button")).toHaveCount(2);

  // A pointer or a Tab that moves straight on asks for nothing.
  const start = stage.locator("[data-live-start]");
  await start.dispatchEvent("pointerenter", { pointerType: "mouse" });
  await start.dispatchEvent("pointerleave", { pointerType: "mouse" });
  await start.dispatchEvent("pointerenter", { pointerType: "touch" });
  await page.waitForTimeout(400);
  expect(await prepared(scene(page))).toBe(false);

  await start.dispatchEvent("pointerenter", { pointerType: "mouse" });
  await expect.poll(() => prepared(scene(page))).toBe(true);
  expect(await awake(scene(page))).toBe(false);
  await expect(stage.locator(".live-poster")).toHaveCount(1);
  await expect(stage.locator("[data-live-status]")).not.toHaveText("Loading James…");
});

test("keyboard focus on the start button prepares the scene", async ({ page }) => {
  await open(page, ready);
  await expect(page.locator("[data-story-chapters] button")).toHaveCount(2);
  await page.keyboard.press("Tab");
  await page.locator("[data-live-start]").focus();
  await expect.poll(() => prepared(scene(page))).toBe(true);
  expect(await awake(scene(page))).toBe(false);
});
