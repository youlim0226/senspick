import { defineConfig, devices } from "@playwright/test";

const PORT = 6006;

/**
 * Storybook 비주얼 회귀 테스트.
 * storybook-static을 6006 포트로 띄운다(없으면 먼저 빌드). 이미 6006에서 `npm run storybook`이 켜져 있으면 그걸 재사용한다.
 * 컴포넌트를 고친 뒤에는 `npm run test:ui`가 매번 다시 빌드해서 비교한다.
 */
export default defineConfig({
  testDir: "./tests/storybook-ui",
  // 플랫폼 이름을 빼서 기준 이미지를 projectName(mobile/desktop)별로만 나눈다
  snapshotPathTemplate: "{testDir}/__screenshots__/{projectName}/{arg}{ext}",
  fullyParallel: true,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: `http://localhost:${PORT}`,
  },
  expect: {
    toHaveScreenshot: {
      animations: "disabled", // 픽셀 비교 노이즈 줄이기
      caret: "hide",
      maxDiffPixelRatio: 0.01,
    },
  },
  projects: [
    { name: "mobile", use: { ...devices["Pixel 7"] } },
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 800 } } },
  ],
  webServer: {
    command: `sh -c '[ -f storybook-static/index.json ] || npm run build-storybook; npx http-server storybook-static -p ${PORT} -s -c-1'`,
    url: `http://localhost:${PORT}/index.json`,
    reuseExistingServer: true,
    timeout: 300_000,
  },
});
