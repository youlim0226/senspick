"use client";

import { useState } from "react";
import { ArrowUpIcon } from "./Icons";

export const MAX_CHAT = 300;

/** 하단 채팅 입력창 (최대 300자) */
export default function ChatInput({
  placeholder = "취향 더 말하기 (예: 단 건 싫어해)",
  onSubmit,
}: {
  placeholder?: string;
  onSubmit: (text: string) => void;
}) {
  const [text, setText] = useState("");

  return (
    <form
      className="flex items-center gap-2 rounded-full border border-neutral-primary bg-fg-neutral-primary py-1 pl-4 pr-1 shadow-sm"
      onSubmit={(e) => {
        e.preventDefault();
        const t = text.trim();
        if (!t) return;
        onSubmit(t);
        setText("");
      }}
    >
      <input
        value={text}
        maxLength={MAX_CHAT}
        onChange={(e) => setText(e.target.value)}
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent text-body-medium outline-none placeholder:text-neutral-tertiary"
      />
      <button
        type="submit"
        aria-label="보내기"
        className="flex size-9 shrink-0 items-center justify-center rounded-full bg-fg-brand-primary text-neutral-inverse active:scale-95"
      >
        <ArrowUpIcon />
      </button>
    </form>
  );
}
