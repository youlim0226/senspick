"use client";

export default function Chip({
  label,
  active = false,
  onClick,
}: {
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button type="button" className="chip" data-active={active} onClick={onClick}>
      {label}
    </button>
  );
}
