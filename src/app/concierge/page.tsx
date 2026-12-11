"use client";

import { track } from "@/lib/analytics";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import ChatInput from "@/components/ChatInput";
import FilterBar from "@/components/FilterBar";
import GiftCard from "@/components/GiftCard";
import Ghost from "@/components/Ghost";
import { fetchRecommend } from "@/lib/api";
import { fallbackCards, getProduct } from "@/lib/products";
import { useSession } from "@/state/session";

const LETTERS = ["A", "B", "C", "D", "E"];
/** 하단 패널에 보여줄 최대 줄 수 (나머지는 비교 보드에서) */
const SUMMARY_ROWS = 3;

const FAIL_MESSAGE =
  "지금 취향을 정리하는 데 잠시 문제가 생겼어요. 상황과 예산 칩으로 먼저 골라보시겠어요?";

function PickyBubble({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-end gap-2.5">
      <Ghost size={34} />
      <div className="flex-1">
        <p className="mb-1 ml-1 text-body-sm font-bold text-ink-500">피키</p>
        <div className="rounded-[18px] border border-line bg-white px-4 py-3 text-body-md leading-snug">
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
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [nonce, setNonce] = useState(0);
  const reqId = useRef(0);

  // 필터·채팅이 바뀌거나 재시도할 때마다 추천을 다시 받는다
  useEffect(() => {
    const id = ++reqId.current;
    setLoading(true);
    setFailed(false);
    const startedAt = performance.now();
    fetchRecommend({ filters, text: chat })
      .then((res) => {
        if (id !== reqId.current) return;
        track("Recommend Result Shown", {
          count: res.recommendations.length,
          mode: res.mode ?? "unknown", // llm | mock | mock-fallback
          latency_ms: Math.round(performance.now() - startedAt),
          has_text: chat.length > 0, // 입력 내용은 보내지 않는다
        });
        setResult(res);
        clearSelected();
      })
      .catch(() => {
        if (id !== reqId.current) return;
        track("Recommend Failed", { latency_ms: Math.round(performance.now() - startedAt) });
        setResult(null);
        setFailed(true);
      })
      .finally(() => {
        if (id === reqId.current) setLoading(false);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters, chat, nonce]);

  const recs = result?.recommendations ?? [];
  const peerProducts = recs.map((r) => getProduct(r.product_id)).filter((p): p is NonNullable<typeof p> => !!p);
  const picked = selected
    .map((id) => recs.find((r) => r.product_id === id))
    .filter((r): r is NonNullable<typeof r> => !!r);
  const canCompare = picked.length >= 2;
  // 담은 순서대로 A, B, C… — 비교 보드의 라벨과 같다
  const summaryRows = picked.slice(0, SUMMARY_ROWS).map((r, i) => ({
    key: r.product_id,
    letter: LETTERS[i],
    name: getProduct(r.product_id)?.name ?? "",
    point: r.comparison_point,
  }));

  return (
    <main className="pb-96">
      <FilterBar />

      <div className="space-y-4 px-5 pt-2">
        {chat && (
          <div className="flex justify-end">
            <p className="max-w-[85%] rounded-[20px] bg-ink-900 px-4 py-2.5 text-body-md font-medium text-white">
              {chat}
            </p>
          </div>
        )}

        {loading && (
          <>
            <PickyBubble>취향을 정리하고 있어요…</PickyBubble>
            <div className="space-y-2.5" aria-busy="true">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-[116px] animate-pulse rounded-[28px] bg-ink-100" />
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
              {fallbackCards().map((p, _i, all) => (
                <GiftCard key={p.id} product={p} peers={all} />
              ))}
            </div>
          </>
        )}

        {!loading && !failed && result && (
          <>
            <PickyBubble>
              조건에 맞는 선물 {recs.length}개를 골랐어요. 마음에 드는 걸 담으면 비교해 드릴게요.
            </PickyBubble>
            <div className="space-y-2.5">
              {recs.map((rec) => {
                const p = getProduct(rec.product_id);
                return p ? (
                  <GiftCard
                    key={p.id}
                    product={p}
                    rec={rec}
                    image={result.images?.[p.id]}
                    peers={peerProducts}
                    selected={selected.includes(p.id)}
                    onToggle={() => {
                      const adding = !selected.includes(p.id);
                      track("Gift Card Toggle", {
                        product_id: p.id,
                        action: adding ? "add" : "remove",
                        rank: recs.indexOf(rec) + 1,
                        selected_count: selected.length + (adding ? 1 : -1),
                      });
                      toggleSelected(p.id);
                    }}
                  />
                ) : null;
              })}
            </div>
          </>
        )}
      </div>

      <div className="fixed bottom-0 left-1/2 z-30 w-full max-w-[430px] -translate-x-1/2 bg-gradient-to-t from-white via-white to-transparent px-5 pb-6 pt-8">
        <ChatInput
          onSubmit={(t) => {
            track("Refine Chat Submit", { text_length: t.length }); // 내용은 보내지 않는다
            setChat(t);
          }}
        />
        <div className="mt-3 rounded-[var(--ds-radius-xl)] bg-ink-900 p-4 text-white">
          <div className="flex items-center justify-between">
            <p className="text-label-lg font-extrabold">
              비교 보드 <span className="text-[#3D8BFF]">{picked.length}개</span>
            </p>
            <span className="text-body-sm font-medium text-ink-300">AI 한 줄 비교</span>
          </div>
          {canCompare ? (
            <ul className="mt-2 space-y-1.5">
              {summaryRows.map((row) => (
                <li key={row.key} className="flex gap-2 text-body-sm leading-snug">
                  <span className="shrink-0 font-extrabold">{row.letter}</span>
                  <p className="line-clamp-2">
                    <span className="font-semibold">{row.name}</span>{" "}
                    <span className="text-ink-300">{row.point}</span>
                  </p>
                </li>
              ))}
              {picked.length > SUMMARY_ROWS && (
                <li className="text-body-sm text-ink-300">
                  외 {picked.length - SUMMARY_ROWS}개는 비교보드에서 볼 수 있어요
                </li>
              )}
            </ul>
          ) : (
            <p className="mt-2 min-h-[42px] text-body-md leading-snug">
              마음에 드는 선물을 2개 이상 담으면 차이를 한 줄로 알려 드려요.
            </p>
          )}
          <button
            className="btn-primary mt-3 !py-2.5"
            disabled={!canCompare}
            onClick={() => {
              track("Open Compare Board", { selected_count: selected.length });
              router.push("/compare");
            }}
          >
            비교보드 열기
          </button>
        </div>
      </div>
    </main>
  );
}
