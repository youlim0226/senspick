"use client";

import { track } from "@/lib/analytics";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Chip from "@/components/Chip";
import Ghost from "@/components/Ghost";
import Logo from "@/components/Logo";
import { SparkleIcon } from "@/components/Icons";
import { BUDGETS, Filters, GENDERS, MAX_OCCASION_NOTE, OCCASIONS, RELATIONS } from "@/lib/types";
import { useSession } from "@/state/session";

const HINTS = ["먹을 걸로", "미니멀하게", "취향을 잘 몰라요"];

function Group({
  title,
  field,
  options,
  children,
}: {
  title: string;
  field: keyof Filters;
  options: readonly string[];
  /** 칩 아래에 덧붙는 영역(예: 기타 상황 입력) */
  children?: React.ReactNode;
}) {
  const { filters, setFilter } = useSession();
  return (
    <section className="mt-8">
      <h2 className="mb-3 text-label-large font-extrabold">{title}</h2>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o}
            className="chip !px-4 !py-2"
            data-active={filters[field] === o}
            onClick={() => setFilter(field, o as never)}
          >
            {o}
          </button>
        ))}
      </div>
      {children}
    </section>
  );
}

/** 화면 2 · 메인 / 조건 선택 */
export default function Home() {
  const router = useRouter();
  const { filters, setFilter, setChat, setResult, clearSelected } = useSession();
  const [text, setText] = useState("");
  const ready = !!(filters.occasion && (filters.occasion !== "기타" || !!filters.occasion_note?.trim()) && filters.relation && filters.gender && filters.budget);

  // 힌트 칩: 누르면 입력창에 붙이고, 다시 누르면 그 말만 빼고 쉼표를 정리한다
  const toggleHint = (h: string) =>
    setText((t) =>
      t.includes(h)
        ? t.replace(h, "").replace(/,\s*,/g, ",").replace(/^[\s,]+|[\s,]+$/g, "")
        : (t ? `${t}, ${h}` : h).slice(0, 300),
    );

  const go = () => {
    track("Find Gifts Click", {
      occasion: filters.occasion ?? null, // 직접 적은 상황 내용은 보내지 않는다
      relation: filters.relation ?? null,
      gender: filters.gender ?? null,
      budget: filters.budget ?? null,
      has_text: text.trim().length > 0, // 입력 내용은 보내지 않는다
    });
    setChat(text.trim());
    setResult(null);
    clearSelected();
    router.push("/concierge");
  };

  return (
    <main className="px-6 pb-44 pt-6">
      <header className="flex items-center justify-between">
        <Logo />
      </header>

      <div className="mt-8 flex items-center gap-2.5">
        <Ghost size={32} />
        <span className="text-label-small font-bold text-neutral-tertiary">피키 · AI 선물 가이드</span>
      </div>
      <h1 className="title mt-3 whitespace-nowrap !tracking-[-0.04em]">어떤 선물을 찾고 있나요?</h1>
      <p className="mt-3 text-body-medium text-neutral-tertiary">네 가지만 고르면 바로 골라 드릴게요.</p>

      <Group title="상황" field="occasion" options={OCCASIONS}>
        {filters.occasion === "기타" && (
          <div className="mt-3 flex items-center rounded-full border border-neutral-primary bg-fg-neutral-primary px-5 py-3 focus-within:border-brand-primary">
            <input
              value={filters.occasion_note ?? ""}
              maxLength={MAX_OCCASION_NOTE}
              onChange={(e) => setFilter("occasion_note", e.target.value)}
              aria-label="어떤 상황인지 적어 주세요"
              placeholder="어떤 상황인가요? 예: 이사, 퇴사, 승진"
              className="min-w-0 flex-1 bg-transparent text-body-medium outline-none placeholder:text-neutral-tertiary"
            />
          </div>
        )}
      </Group>
      <Group title="관계" field="relation" options={RELATIONS} />
      <Group title="성별" field="gender" options={GENDERS} />
      <Group title="예산" field="budget" options={BUDGETS.map((b) => b.label)} />

      <section className="mt-8">
        <h2 className="mb-3 text-label-small font-extrabold">
          취향 한마디 <span className="font-medium text-neutral-tertiary">(선택)</span>
        </h2>
        <div className="flex items-center gap-3 rounded-full border border-neutral-primary bg-fg-neutral-primary px-5 py-3.5">
          <SparkleIcon size={20} />
          <input
            value={text}
            maxLength={300}
            onChange={(e) => setText(e.target.value)}
            placeholder="예: 향수 말고 먹을 걸로, 미니멀리스트야"
            className="min-w-0 flex-1 bg-transparent text-body-medium outline-none placeholder:text-neutral-tertiary"
          />
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {HINTS.map((h) => (
            <Chip key={h} label={h} tone="secondary" weight="medium" active={text.includes(h)} onClick={() => toggleHint(h)} />
          ))}
        </div>
      </section>

      <div className="fixed bottom-0 left-1/2 z-30 w-full max-w-[430px] -translate-x-1/2 bg-gradient-to-t from-bg-neutral-primary via-bg-neutral-primary to-transparent px-6 pb-8 pt-10">
        <button className="btn-primary" disabled={!ready} onClick={go}>
          {ready ? "선물 후보 보기" : "상황, 관계, 성별, 예산을 골라주세요"}
        </button>
      </div>
    </main>
  );
}
