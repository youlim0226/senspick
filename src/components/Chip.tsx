"use client";

import type { ReactNode } from "react";

export default function Chip({
  label,
  active = false,
  icon,
  tone = "brand",
  size = "md",
  onClick,
}: {
  label: string;
  active?: boolean;
  /** 글자 앞에 붙는 아이콘(선택) */
  icon?: ReactNode;
  /** 선택됐을 때의 색: brand(기본, 핵심 선택) · secondary(한 단계 약함) · neutral(가장 약함, 회색) */
  tone?: "brand" | "secondary" | "neutral";
  /** sm: 버튼과 구분되는 작은 칩(하위 선택용) */
  size?: "md" | "sm";
  onClick?: () => void;
}) {
  return (
    <button type="button" className={`chip ${size === "sm" ? "chip-sm" : ""} ${icon ? "gap-2" : ""}`} data-active={active} data-tone={tone} onClick={onClick}>
      {icon}
      {label}
    </button>
  );
}
