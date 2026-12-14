/** 아웃링크 클릭 추적 (클라이언트). 개인정보 없이 탭 단위 익명 세션 ID만 사용한다. */

export interface OutlinkClick {
  product_id: string;
  mall: string;
  source: "naver" | "seed";
}

export function sessionId() {
  try {
    let id = sessionStorage.getItem("sp_sid");
    if (!id) {
      id = Math.random().toString(36).slice(2, 12);
      sessionStorage.setItem("sp_sid", id);
    }
    return id;
  } catch {
    return "anon";
  }
}

export function trackOutlinkClick(click: OutlinkClick) {
  const body = JSON.stringify({
    event: "outlink_click",
    session_id: sessionId(),
    ...click,
  });
  try {
    // 새 탭으로 이동하는 클릭과 함께 전송해도 끊기지 않도록 beacon 사용
    if (!navigator.sendBeacon("/api/track", new Blob([body], { type: "application/json" }))) {
      void fetch("/api/track", { method: "POST", body, keepalive: true });
    }
  } catch {
    /* 추적 실패가 이동을 막으면 안 된다 */
  }
}

export interface RecommendFeedback {
  helpful: boolean;
  reasons?: string[];
  text: string;
  product_ids: string[];
}

/** 비교 보드 추천 피드백 전송. 실패해도 화면은 그대로 둔다. */
export function sendFeedback(feedback: RecommendFeedback) {
  try {
    void fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ session_id: sessionId(), ...feedback }),
      keepalive: true,
    });
  } catch {
    /* 피드백 전송 실패가 화면을 막으면 안 된다 */
  }
}
