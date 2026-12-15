"use client";

import { useState } from "react";
import { track } from "@/lib/analytics";
import { useRouter } from "next/navigation";
import { BackIcon, ChevronDownIcon } from "./Icons";
import { useSession } from "@/state/session";
import { BUDGETS, Filters, GENDERS, OCCASIONS, RELATIONS } from "@/lib/types";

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
  const current = GROUPS.find((g) => g.key === open);

  return (
    <div className="sticky top-0 z-20 bg-white/95 backdrop-blur">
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
              {filters[g.key] ?? "선택"}
              <span className={`ml-1 transition-transform ${open === g.key ? "rotate-180" : ""}`}>
                <ChevronDownIcon />
              </span>
            </button>
          ))}
        </div>
        <span className="w-8" />
      </div>
      {current && (
        <div className="flex animate-fadeIn gap-2 overflow-x-auto bg-surface px-5 py-3 no-scrollbar">
          {current.options.map((opt) => (
            <button
              key={opt}
              type="button"
              className="chip chip-sm"
              data-active={filters[current.key] === opt}
              onClick={() => {
                if (filters[current.key] !== opt) track("Result Filter Change", { field: current.key, value: opt });
                setFilter(current.key, opt as never);
                setOpen(null);
              }}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
