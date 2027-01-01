"use client";

import { useState } from "react";
import { track } from "@/lib/analytics";
import { useRouter } from "next/navigation";
import { BackIcon, ChevronDownIcon } from "./Icons";
import { useSession } from "@/state/session";
import { BUDGETS, Filters, GENDERS, MAX_OCCASION_NOTE, OCCASIONS, RELATIONS, occasionLabel } from "@/lib/types";

const GROUPS: { key: keyof Filters; options: readonly string[] }[] = [
  { key: "occasion", options: OCCASIONS },
  { key: "relation", options: RELATIONS },
  { key: "gender", options: GENDERS },
  { key: "budget", options: BUDGETS.map((b) => b.label) },
];

/** 상단 고정 헤더: 뒤로가기 + 상황·관계·성별·예산 요약 칩 (탭하면 즉시 수정) */
export default function FilterBar() {
  const router = useRouter();
  const { filters, setFilter } = useSession();
  const [open, setOpen] = useState<keyof Filters | null>(null);
  const [draft, setDraft] = useState("");
  const current = GROUPS.find((g) => g.key === open);

  return (
    <div className="sticky top-0 z-20 bg-neutral-primary/95 backdrop-blur">
      <div className="flex items-center gap-2 px-5 py-3">
        <button aria-label="뒤로" onClick={() => router.push("/home")} className="-ml-1 mr-1 p-1">
          <BackIcon />
        </button>
        <div className="flex flex-1 justify-center gap-2 overflow-x-auto no-scrollbar">
          {GROUPS.map((g) => (
            <button
              key={g.key}
              type="button"
              className="chip chip-sm !py-1"
              data-active={open === g.key}
              onClick={() => setOpen(open === g.key ? null : g.key)}
            >
              {(g.key === "occasion" ? occasionLabel(filters) : filters[g.key]) ?? "선택"}
              <span className={`ml-1 transition-transform ${open === g.key ? "rotate-180" : ""}`}>
                <ChevronDownIcon />
              </span>
            </button>
          ))}
        </div>
        <span className="w-8" />
      </div>
      {current && (
        <div className="flex animate-fadeIn gap-2 overflow-x-auto bg-neutral-secondary px-5 py-3 no-scrollbar">
          {current.options.map((opt) => (
            <button
              key={opt}
              type="button"
              className="chip chip-sm"
              data-active={filters[current.key] === opt}
              onClick={() => {
                if (filters[current.key] !== opt) track("Result Filter Change", { field: current.key, value: opt });
                setFilter(current.key, opt as never);
                // 기타는 상황을 적어야 하므로 펼침을 닫지 않고 입력칸을 보여준다
                if (opt === "기타") setDraft(filters.occasion_note ?? "");
                else setOpen(null);
              }}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
      {current?.key === "occasion" && filters.occasion === "기타" && (
        <form
          className="flex animate-fadeIn items-center gap-2 bg-neutral-secondary px-5 pb-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (!draft.trim()) return;
            setFilter("occasion_note", draft.trim());
            setOpen(null);
          }}
        >
          <input
            value={draft}
            maxLength={MAX_OCCASION_NOTE}
            onChange={(e) => setDraft(e.target.value)}
            aria-label="어떤 상황인지 적어 주세요"
            placeholder="어떤 상황인가요? 예: 이사, 퇴사"
            className="min-w-0 flex-1 rounded-full border border-neutral-primary bg-fg-neutral-primary px-4 py-2 text-body-medium outline-none placeholder:text-neutral-tertiary focus:border-brand-primary"
          />
          <button type="submit" className="chip chip-sm" data-active={!!draft.trim()} disabled={!draft.trim()}>
            적용
          </button>
        </form>
      )}
    </div>
  );
}
