"use client";

import { startPageDuration, track } from "@/lib/analytics";
import StepLoading from "@/components/StepLoading";
import { loadingSteps } from "@/lib/loadingSteps";
import Toast from "@/components/Toast";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import ChatInput from "@/components/ChatInput";
import CompareBar, { MAX_COMPARE } from "@/components/CompareBar";
import FilterBar from "@/components/FilterBar";
import GiftCard from "@/components/GiftCard";
import GiftCardSkeleton from "@/components/GiftCardSkeleton";
import Ghost from "@/components/Ghost";
import { fetchRecommend } from "@/lib/api";
import { fallbackCards, getProduct } from "@/lib/products";
import { Recommendation, RecommendResponse } from "@/lib/types";
import { useSession } from "@/state/session";

const FAIL_MESSAGE =
  "지금 취향을 정리하는 데 잠시 문제가 생겼어요. 상황과 예산 칩으로 먼저 골라보시겠어요?";

/** 조건에 딱 맞는 상품이 없어 비슷한 상품으로 대신 추천했을 때의 안내 문구 */
function relaxedMessage(f: RecommendResponse["relaxed_for"], n: number) {
  const tail = "마음에 드는 걸 담으면 비교해 드릴게요.";
  if (f?.kind && f.same_kind) return `${f.budget ?? ""} ${f.kind}는 없지만, 다른 ${f.kind} ${n}개를 골랐어요. ${tail}`.trim();
  if (f?.kind) return `${f.budget ? `${f.budget} ` : ""}${f.kind}는 없지만, 비슷한 선물 ${n}개를 골랐어요. ${tail}`;
  return `${f?.budget ?? "말씀하신 가격대"}에 딱 맞는 선물은 없어서, 가장 비슷한 가격대의 선물 ${n}개를 골랐어요. ${tail}`;
}

/** state: 선물을 찾는 중이면 searching(두리번), 선물을 골라 왔으면 found(웃으며 폴짝) */
function PickyBubble({ state, children }: { state?: "searching" | "found"; children: React.ReactNode }) {
  return (
    <div className="flex items-end gap-2.5">
      <Ghost
        size={34}
        mood={state === "found" ? "happy" : "open"}
        motion={state === "found" ? "cheer" : state === "searching" ? "search" : undefined}
      />
      <div className="flex-1">
        <p className="mb-1 ml-1 text-body-small font-bold text-neutral-tertiary">피키</p>
        <div className="rounded-(--ds-radius-large) border border-neutral-primary bg-fg-neutral-primary px-4 py-3 text-body-medium leading-snug">
          {children}
        </div>
      </div>
    </div>
  );
}

/** 화면 3 · 추천 결과 (피키 채팅) */
export default function Concierge() {
  const router = useRouter();
  const { filters, chat, setChat, result, setResult, selected, toggleSelected, clearSelected } =
    useSession();
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const showToast = (msg: string) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2500);
  };
  useEffect(() => () => clearTimeout(toastTimer.current), []);
  useEffect(() => startPageDuration("concierge"), []);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [nonce, setNonce] = useState(0);
  const reqId = useRef(0);
  // "취향 더 말하기"로 상품을 더 추가하는 중인지, 그동안 보여줄 입력 문장, 추가 이력
  // roundShown: 지금 라운드에 이미 보여준 상품 수 (새 라운드면 0)
  const addRef = useRef<{ text: string; roundShown: number } | null>(null);
  const [appending, setAppending] = useState<string | null>(null);
  // 채팅을 치면 내 말풍선(과 아래에 붙는 새 상품)으로 자동 스크롤하기 위한 위치
  const appendRef = useRef<HTMLDivElement>(null);
  const [appendFailed, setAppendFailed] = useState(false);
  const [baseText, setBaseText] = useState(chat);
  const [turns, setTurns] = useState<{ text: string; count: number; newRound: boolean }[]>([]);

  // 필터·채팅이 바뀌거나 재시도할 때마다 추천을 받는다. 취향을 더 말한 경우엔 기존 상품은 두고 새 상품만 뒤에 붙인다.
  useEffect(() => {
    const id = ++reqId.current;
    const add = addRef.current;
    addRef.current = null;
    const base = add && result ? result : null;
    setLoading(true);
    setFailed(false);
    setAppendFailed(false);
    setAppending(base ? add!.text : null);
    if (!base) {
      setTurns([]);
      setBaseText(chat);
    }
    const startedAt = performance.now();
    fetchRecommend({
      filters,
      text: chat,
      exclude_ids: base?.recommendations.map((r) => r.product_id),
      round_shown: base ? add!.roundShown : undefined,
    })
      .then((res) => {
        if (id !== reqId.current) return;
        track("Recommend Result Shown", {
          count: res.recommendations.length,
          mode: res.mode ?? "unknown", // llm | mock | mock-fallback
          latency_ms: Math.round(performance.now() - startedAt),
          has_text: chat.length > 0, // 입력 내용은 보내지 않는다
          appended: !!base,
          relaxed: !!res.relaxed,
        });
        if (base) {
          setResult({
            ...base,
            recommendations: [...base.recommendations, ...res.recommendations],
            images: { ...base.images, ...res.images },
            offers: { ...base.offers, ...res.offers },
          });
          setTurns((t) => [...t, { text: add!.text, count: res.recommendations.length, newRound: add!.roundShown === 0 }]);
        } else {
          setResult(res);
          clearSelected();
        }
      })
      .catch(() => {
        if (id !== reqId.current) return;
        track("Recommend Failed", { latency_ms: Math.round(performance.now() - startedAt) });
        if (base) {
          setAppendFailed(true); // 이미 보여준 상품은 그대로 둔다
        } else {
          setResult(null);
          setFailed(true);
        }
      })
      .finally(() => {
        if (id !== reqId.current) return;
        setLoading(false);
        setAppending(null);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters, chat, nonce]);

  useEffect(() => {
    if (appending) appendRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [appending]);

  const recs = result?.recommendations ?? [];
  const peerProducts = recs.map((r) => getProduct(r.product_id)).filter((p): p is NonNullable<typeof p> => !!p);
  const picked = selected
    .map((id) => recs.find((r) => r.product_id === id))
    .filter((r): r is NonNullable<typeof r> => !!r);
  const baseCount = recs.length - turns.reduce((n, t) => n + t.count, 0);
  // 지금 라운드(처음 추천 또는 마지막 새 라운드부터)에 보여준 상품 수. 한 라운드는 최대 5개
  const lastRound = turns.map((t) => t.newRound).lastIndexOf(true);
  const roundCount =
    lastRound < 0 ? recs.length : turns.slice(lastRound).reduce((n, t) => n + t.count, 0);

  const renderCards = (list: Recommendation[]) => (
    <div className="space-y-2.5">
      {list.map((rec, i) => {
        const p = getProduct(rec.product_id);
        return p ? (
          <div key={p.id} className="card-enter" style={{ "--enter-index": i } as React.CSSProperties}>
            <GiftCard
              product={p}
              rec={rec}
              image={result?.images?.[p.id]}
              peers={peerProducts}
              selected={selected.includes(p.id)}
              onToggle={() => {
                const adding = !selected.includes(p.id);
                if (adding && selected.length >= MAX_COMPARE) {
                  showToast("최대 4개까지 담을 수 있어요. 다른 상품을 담으려면 하나를 빼 주세요");
                  return;
                }
                track("Gift Card Toggle", {
                  product_id: p.id,
                  action: adding ? "add" : "remove",
                  rank: recs.indexOf(rec) + 1,
                  selected_count: selected.length + (adding ? 1 : -1),
                });
                toggleSelected(p.id);
              }}
            />
          </div>
        ) : null;
      })}
    </div>
  );

  const userBubble = (text: string) => (
    <div className="flex justify-end">
      <p className="max-w-[85%] rounded-(--ds-radius-large) bg-fg-neutral-inverse px-4 py-2.5 text-body-medium font-medium text-neutral-inverse">
        {text}
      </p>
    </div>
  );

  return (
    <main className="pb-60">
      <FilterBar />

      <div className="space-y-4 px-5 pt-2">
        {baseText && userBubble(baseText)}

        {loading && !appending && (
          <>
            <PickyBubble state="searching">
              <StepLoading steps={loadingSteps(filters, chat)} />
            </PickyBubble>
            <div className="space-y-2.5" aria-busy="true">
              {[0, 1, 2, 3].map((i) => (
                <GiftCardSkeleton key={i} />
              ))}
            </div>
          </>
        )}

        {!loading && failed && (
          <>
            <PickyBubble>
              {FAIL_MESSAGE}
              <button className="btn-outline mt-3 !py-3" onClick={() => {
                  track("Retry Recommend");
                  setNonce((n) => n + 1);
                }}>
                다시 시도
              </button>
            </PickyBubble>
            <div className="space-y-2.5">
              {fallbackCards().map((p, i, all) => (
                // 링크 카드는 감싼 div가 늘려주므로 배치는 그대로다
                <div key={p.id} className="card-enter grid" style={{ "--enter-index": i } as React.CSSProperties}>
                  <GiftCard product={p} peers={all} />
                </div>
              ))}
            </div>
          </>
        )}

        {!failed && result && (!loading || appending) && (
          <>
            <PickyBubble state={baseCount > 0 ? "found" : undefined}>
              {baseCount === 0 && result.empty_for
                ? `${result.empty_for}에 어울리는 선물은 아직 준비되지 않았어요. 다른 상황이나 취향으로 말씀해 주시겠어요?`
                : baseCount === 0
                ? `${filters.budget ?? "말씀하신"} 가격대 선물은 아직 준비 중이에요. 다른 예산을 골라보시겠어요?`
                : result.relaxed
                  ? relaxedMessage(result.relaxed_for, baseCount)
                  : baseText
                    ? `말씀하신 취향을 반영해 ${baseCount}개를 골랐어요. 마음에 드는 걸 담으면 비교해 드릴게요.`
                    : `조건에 맞는 선물 ${baseCount}개를 골랐어요. 마음에 드는 걸 담으면 비교해 드릴게요.`}
            </PickyBubble>
            {renderCards(recs.slice(0, baseCount))}

            {turns.map((t, i) => {
              const start = baseCount + turns.slice(0, i).reduce((n, x) => n + x.count, 0);
              return (
                <div key={i} className="space-y-4">
                  {userBubble(t.text)}
                  <PickyBubble state={t.count > 0 ? "found" : undefined}>
                    {t.count > 0
                      ? `말씀하신 취향을 반영해 ${t.count}개를 ${t.newRound ? "새로" : "더"} 골랐어요.`
                      : "더 추가할 만한 선물을 찾지 못했어요. 지금 고른 선물에서 비교해 보세요."}
                  </PickyBubble>
                  {renderCards(recs.slice(start, start + t.count))}
                </div>
              );
            })}

            {appending && (
              <div ref={appendRef} className="scroll-mt-16 space-y-4">
                {userBubble(appending)}
                <PickyBubble state="searching">
                  <StepLoading steps={["취향을 반영해 더 찾고 있어요…", "새로 말씀하신 취향에 맞는 선물을 고르는 중이에요…"]} />
                </PickyBubble>
                <div className="space-y-2.5" aria-busy="true">
                  {[0, 1].map((i) => (
                    <GiftCardSkeleton key={i} />
                  ))}
                </div>
              </div>
            )}

            {appendFailed && (
              <PickyBubble>추가 선물을 찾는 데 문제가 생겼어요. 한 번 더 말씀해 주시겠어요?</PickyBubble>
            )}
          </>
        )}
      </div>

      {/* 하단 고정 영역: 위쪽 띠만 번지고 채팅창·비교 보드 뒤는 흰색이라 카드가 비치지 않는다 */}
      <div className="pointer-events-none fixed bottom-0 left-1/2 z-30 w-full max-w-[430px] -translate-x-1/2">
        <div className="h-6 bg-gradient-to-t from-bg-neutral-primary to-transparent" />
        <div className="pointer-events-auto bg-neutral-primary px-5 pb-6">
          <Toast message={toast} />
          <ChatInput
            onSubmit={(t) => {
              track("Refine Chat Submit", { text_length: t.length }); // 내용은 보내지 않는다
              if (result && !failed && !loading) {
                // 기존 상품과 대화 이력은 그대로 두고, 이어서 말한 취향까지 합쳐 새 상품만 아래에 더 받는다.
                // 한 라운드는 최대 5개라, 이미 5개를 보여줬으면 새 라운드로 최대 5개를 더 찾는다.
                addRef.current = { text: t, roundShown: roundCount >= 5 ? 0 : roundCount };
                setChat(`${chat} ${t}`.trim().slice(-300));
              } else {
                setChat(t);
                window.scrollTo({ top: 0, behavior: "smooth" }); // 처음부터 다시 찾으니 맨 위에서 새 결과를 보여준다
              }
            }}
          />
          <div className="mt-3">
            <CompareBar
              count={picked.length}
              onOpen={() => {
                track("Open Compare Board", { selected_count: selected.length });
                router.push("/compare");
              }}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
