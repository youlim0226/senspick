"use client";

import { createContext, useContext, useMemo, useState, ReactNode } from "react";
import { Filters, RecommendResponse } from "@/lib/types";

interface SessionValue {
  filters: Filters;
  setFilter: <K extends keyof Filters>(key: K, value: Filters[K]) => void;
  chat: string;
  setChat: (v: string) => void;
  result: RecommendResponse | null;
  setResult: (r: RecommendResponse | null) => void;
  /** 추천 결과에서 비교하려고 담은 상품 ID (담은 순서 = A, B, C…) */
  selected: string[];
  toggleSelected: (id: string) => void;
  clearSelected: () => void;
}

const SessionCtx = createContext<SessionValue | null>(null);

/** 세션 내 선택 상태만 메모리에 보관한다 (저장 X) */
export function SessionProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState<Filters>({
    occasion: null,
    occasion_note: "",
    relation: null,
    gender: null,
    budget: null,
  });
  const [chat, setChat] = useState("");
  const [result, setResult] = useState<RecommendResponse | null>(null);
  const [selected, setSelected] = useState<string[]>([]);

  const value = useMemo<SessionValue>(
    () => ({
      filters,
      setFilter: (key, v) => setFilters((f) => ({ ...f, [key]: v })),
      chat,
      setChat,
      result,
      setResult,
      selected,
      toggleSelected: (id) =>
        setSelected((cur) =>
          cur.includes(id) ? cur.filter((x) => x !== id) : cur.length >= 4 ? cur : [...cur, id],
        ),
      clearSelected: () => setSelected([]),
    }),
    [filters, chat, result, selected],
  );

  return <SessionCtx.Provider value={value}>{children}</SessionCtx.Provider>;
}

export function useSession() {
  const ctx = useContext(SessionCtx);
  if (!ctx) throw new Error("SessionProvider missing");
  return ctx;
}
