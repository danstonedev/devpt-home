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

const scene = (page, teaser) =>
  page.frames().find(
    (frame) =>
      frame.url().startsWith(`${lab}/showcase/`) &&
      frame.url().includes("teaser") === teaser,
  );

const awake = (frame) =>
  frame.evaluate(() =>
    window.received.some(
      (message) =>
        message.type === "simlab-showcase-visibility" && message.visible,
    ),
  );

const post = (frame, message) =>
  frame.evaluate((data) => parent.postMessage(data, "*"), message);

const ready = { type: "simlab-showcase-ready", manifest, reportsPatient: true };

test("neither scene starts until asked, and the still stays until the patient is up", async ({
  page,
}) => {
  await open(page, ready);
  const hero = page.locator(".hero-native");
  await expect(hero.locator("iframe")).not.toHaveAttribute("src", /./);
  await expect(page.locator("[data-story-chapters] button")).toHaveCount(2);
  expect(await awake(scene(page, false))).toBe(false);

  await hero.locator("[data-live-start]").click();
  await expect(hero.locator("[data-live-status]")).toHaveText("Loading James…");
  await expect.poll(() => scene(page, true) !== undefined).toBe(true);
  await hero.locator("iframe").scrollIntoViewIfNeeded();
  await expect.poll(() => awake(scene(page, true))).toBe(true);
  await expect(hero.locator(".live-poster")).toHaveCount(1);
  await post(scene(page, true), {
    type: "simlab-showcase-patient",
    state: "ready",
  });
  await expect(hero.locator(".live-poster")).toHaveCount(0);
  await expect(page.locator(".native-gallery .live-poster")).toHaveCount(1);
});

test("a chapter with no patient opens the tour without waiting for one", async ({
  page,
}) => {
  await open(page, ready);
  await page.locator('[data-story-chapters] [data-chapter="reason"]').click();
  await expect(page.locator(".native-gallery .live-poster")).toHaveCount(0);
  await expect.poll(() => awake(scene(page, false))).toBe(true);
});

test("a simLAB build that does not report the patient still opens", async ({
  page,
}) => {
  await open(page, { type: "simlab-showcase-ready", manifest });
  await page.getByRole("link", { name: "Watch James’s visit" }).click();
  await expect(page.locator(".native-gallery .live-poster")).toHaveCount(0);
  await expect(page.locator(".hero-native .live-poster")).toHaveCount(1);
});
