import * as amplitude from "@amplitude/analytics-browser";
import mixpanel from "mixpanel-browser";

/**
 * Mixpanel + Amplitude 연동 (클라이언트 전용). 같은 이벤트 이름·속성을 두 곳에 똑같이 보낸다.
 * 토큰은 NEXT_PUBLIC_MIXPANEL_TOKEN / NEXT_PUBLIC_AMPLITUDE_API_KEY 환경 변수에서만 읽고,
 * 없는 쪽은 조용히 무시된다.
 * 개인정보 보호: 로그인·식별(identify)을 하지 않고, 유저가 입력한 자유 텍스트는 보내지 않는다.
 */
const MP_TOKEN = process.env.NEXT_PUBLIC_MIXPANEL_TOKEN?.trim();
const AMP_KEY = process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY?.trim();
let mpReady = false;
let ampReady = false;

function initMixpanel() {
  if (mpReady || !MP_TOKEN || typeof window === "undefined") return mpReady;
  try {
    mixpanel.init(MP_TOKEN, {
      autocapture: false, // 페이지뷰·주요 버튼만 직접 보낸다
      track_pageview: false, // App Router는 경로 변경을 직접 감지해서 보낸다
      persistence: "localStorage",
      ip: false,
    });
    mpReady = true;
  } catch {
    /* 분석 실패가 앱을 막으면 안 된다 */
  }
  return mpReady;
}

function initAmplitude() {
  if (ampReady || !AMP_KEY || typeof window === "undefined") return ampReady;
  try {
    amplitude.init(AMP_KEY, {
      serverZone: "US", // 프로젝트 리전(US). EU 프로젝트로 바꾸면 "EU"
      autocapture: false, // 믹스패널과 동일하게 직접 보낸 이벤트만 기록
      identityStorage: "localStorage",
      trackingOptions: { ipAddress: false },
    });
    ampReady = true;
  } catch {
    /* noop */
  }
  return ampReady;
}

export function track(event: string, props?: Record<string, string | number | boolean | null>) {
  if (initMixpanel()) {
    try {
      mixpanel.track(event, props);
    } catch {
      /* noop */
    }
  }
  if (initAmplitude()) {
    try {
      amplitude.track(event, props);
    } catch {
      /* noop */
    }
  }
}

export const trackPageView = (path: string) => track("Page View", { path });

/**
 * 화면 체류 시간 측정: 탭이 보이는 시간만 모아서, 화면을 떠날 때(이동·탭 닫기) 한 번 보낸다.
 * 경로와 초 단위 숫자만 보내고 입력한 내용은 보내지 않는다. 1초 미만은 무시한다.
 */
export function startPageDuration(screen: string) {
  let visibleMs = 0;
  let since = document.visibilityState === "visible" ? Date.now() : null;
  let sent = false;

  const pause = () => {
    if (since !== null) visibleMs += Date.now() - since;
    since = null;
  };
  const onVisibility = () => {
    if (document.visibilityState === "visible") since = Date.now();
    else pause();
  };
  const flush = () => {
    if (sent) return;
    sent = true;
    pause();
    const seconds = Math.round(visibleMs / 1000);
    if (seconds >= 1) track("Page Duration", { screen, seconds });
  };

  document.addEventListener("visibilitychange", onVisibility);
  window.addEventListener("pagehide", flush);
  return () => {
    document.removeEventListener("visibilitychange", onVisibility);
    window.removeEventListener("pagehide", flush);
    flush();
  };
}
