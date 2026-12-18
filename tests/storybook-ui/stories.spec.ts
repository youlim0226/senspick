import { expect, test } from "@playwright/test";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

/**
 * Storybook의 모든 스토리를 열어서 (1) 가로 오버플로우가 없는지, (2) #storybook-root 스크린샷이 기준과 같은지 본다.
 * 목록은 빌드된 storybook-static/index.json에서 읽는다. 없으면 아래 핵심 스토리 id만 쓴다.
 * 일부만 돌리려면 STORY_FILTER=chip 처럼 id에 들어갈 말을 지정한다.
 */
const FALLBACK_IDS = [
  "app-chip--default",
  "app-chip--selected",
  "app-toast--default",
  "app-giftcardskeleton--default",
  "ui-button--default",
];

function storyIds(): string[] {
  const file = path.join(process.cwd(), "storybook-static", "index.json");
  let ids = FALLBACK_IDS;
  if (existsSync(file)) {
    const index = JSON.parse(readFileSync(file, "utf8")) as { entries: Record<string, { id: string; type: string }> };
    ids = Object.values(index.entries)
      .filter((e) => e.type === "story")
      .map((e) => e.id);
  }
  const filter = process.env.STORY_FILTER;
  return filter ? ids.filter((id) => id.includes(filter)) : ids;
}

for (const id of storyIds()) {
  test(id, async ({ page }) => {
    await page.goto(`/iframe.html?id=${id}&viewMode=story`);
    // 스토리 렌더가 끝나면 body에 sb-show-main(성공) 또는 sb-show-errordisplay(오류)가 붙는다
    await page.waitForSelector("body.sb-show-main, body.sb-show-errordisplay");
    await expect(page.locator("body.sb-show-errordisplay"), "스토리 렌더 오류").toHaveCount(0);
    await page.evaluate(() => document.fonts.ready);

    // 가로 스크롤/오버플로우가 없어야 한다
    const overflow = await page.evaluate(() => {
      const de = document.documentElement;
      const root = document.querySelector("#storybook-root");
      return {
        page: de.scrollWidth > de.clientWidth,
        root: !!root && root.scrollWidth > root.clientWidth,
        scrollWidth: de.scrollWidth,
        clientWidth: de.clientWidth,
      };
    });
    expect(overflow, `가로 오버플로우 (scrollWidth ${overflow.scrollWidth} > clientWidth ${overflow.clientWidth})`).toMatchObject({
      page: false,
      root: false,
    });

    // 다이얼로그처럼 root 밖(portal)에 그려지는 스토리는 root가 비어 있으므로 화면 전체를 찍는다
    const box = await page.locator("#storybook-root").boundingBox();
    const target = box && box.width > 0 && box.height > 0 ? page.locator("#storybook-root") : page;
    await expect(target).toHaveScreenshot(`${id}.png`, { maxDiffPixelRatio: 0.01 });
  });
}
