import mixpanel from "mixpanel-browser";

/**
 * Mixpanel 연동 (클라이언트 전용). 토큰은 NEXT_PUBLIC_MIXPANEL_TOKEN 환경 변수에서만 읽고,
 * 토큰이 없으면 모든 호출이 조용히 무시된다.
 * 개인정보 보호: 로그인·식별(identify)을 하지 않고, 유저가 입력한 자유 텍스트는 보내지 않는다.
 */
const TOKEN = process.env.NEXT_PUBLIC_MIXPANEL_TOKEN?.trim();
let ready = false;

function init() {
  if (ready || !TOKEN || typeof window === "undefined") return ready;
  try {
    mixpanel.init(TOKEN, {
      autocapture: false, // 페이지뷰·주요 버튼만 직접 보낸다
      track_pageview: false, // App Router는 경로 변경을 직접 감지해서 보낸다
      persistence: "localStorage",
      ip: false,
    });
    ready = true;
  } catch {
    /* 분석 실패가 앱을 막으면 안 된다 */
  }
  return ready;
}

export function track(event: string, props?: Record<string, string | number | boolean | null>) {
  if (!init()) return;
  try {
    mixpanel.track(event, props);
  } catch {
    /* noop */
  }
}

export const trackPageView = (path: string) => track("Page View", { path });
