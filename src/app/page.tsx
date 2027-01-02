"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { track } from "@/lib/analytics";
import Ghost from "@/components/Ghost";
import Logo from "@/components/Logo";
import { CopyIcon, GiftIcon, HeartIcon, SparkleIcon } from "@/components/Icons";

const STEPS = [
  {
    title: "선물 고민,\n피키가 같이 할게요",
    body: "상황만 알려주면 받는 사람 취향에 맞는 선물을 1분 안에 골라 드려요.",
    cta: "다음",
  },
  {
    title: "칩 네번이면 충분해요",
    body: "네가지 칩만 고르고 취향은 피키에게 편하게 말해 주세요. 잘 몰라도 괜찮아요.",
    cta: "다음",
  },
  {
    title: "고민되면 비교하고,\n메시지까지 한 번에",
    body: "결정적인 차이를 한 줄로 알려주고, 함께 보낼 메시지도 골라 드려요.",
    cta: "피키와 선물 고르기",
  },
];

function MiniChips({ label, items }: { label: string; items: { text: string; on?: boolean }[] }) {
  return (
    <div className="first:mt-0 mt-5">
      <p className="mb-2 text-body-small font-bold text-neutral-secondary">{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {items.map((c) => (
          <span key={c.text} className="chip chip-sm !px-3" data-active={!!c.on}>
            {c.text}
          </span>
        ))}
      </div>
    </div>
  );
}

/** 1페이지: 피키 + 선물·반짝임·하트 */
function Illustration1() {
  return (
    <div className="relative mx-auto aspect-square w-3/4">
      <div className="absolute inset-0 rounded-full bg-fg-brand-secondary" />
      <div className="absolute left-0 top-[13%]"><GiftIcon size={36} /></div>
      <div className="absolute left-[86%] top-[17%] text-neutral-primary"><SparkleIcon size={24} /></div>
      <div className="absolute left-[88%] top-[76%]"><HeartIcon size={24} /></div>
      <div className="absolute left-[20%] top-[27%] w-[60%]">
        <Ghost size={300} motion="hello" className="h-auto w-full" />
      </div>
    </div>
  );
}

/** 2페이지: 칩 카드 + 말풍선 + 피키 */
function Illustration2() {
  return (
    <div className="relative mb-12 ml-[8%] w-[66%]">
      <div className="rounded-(--ds-radius-large) border border-neutral-primary bg-fg-neutral-primary p-5">
        <MiniChips label="상황" items={[{ text: "생일", on: true }, { text: "집들이" }, { text: "감사" }]} />
        <MiniChips label="관계" items={[{ text: "친구", on: true }, { text: "연인" }, { text: "가족" }]} />
        <div className="mt-5 flex flex-col items-center gap-1.5" aria-label="더 있어요">
          {[0, 1].map((i) => (
            <span key={i} className="size-1.5 rounded-full bg-fg-neutral-subtle" />
          ))}
        </div>
      </div>
      <div className="absolute -bottom-[18px] left-[54%] whitespace-nowrap rounded-(--ds-radius-medium) border border-neutral-primary bg-fg-neutral-primary px-3.5 py-2 text-label-small font-semibold">
        미니멀리스트야!
      </div>
      <Ghost size={76} className="absolute -bottom-[68px] -right-[26%]" />
    </div>
  );
}

/** 3페이지: 비교 보드 + 한 줄 메시지 + 웃는 피키 */
function Illustration3() {
  return (
    <div className="relative ml-[8%] w-[70%]">
      <div className="rounded-(--ds-radius-large) bg-fg-neutral-inverse p-4 text-neutral-inverse">
        <p className="text-label-small font-bold">
          비교 보드 <span className="text-brand-inverse">2개</span>
        </p>
        <p className="mt-1.5 text-ui-label font-medium">
          드립백은 패키징이 고급스럽고, 그래놀라는 매일 먹기 실용적이에요.
        </p>
      </div>
      <div className="ml-[8%] mt-3 w-max rounded-(--ds-radius-large) border border-neutral-primary bg-fg-neutral-primary p-4">
        <p className="text-body-small font-bold text-neutral-tertiary">함께 보낼 한 줄 메시지</p>
        <p className="mt-1.5 whitespace-nowrap text-ui-label font-medium">생일 축하해! 네 취향 떠올리면서 골랐어.</p>
        <p className="mt-3 flex items-center gap-1.5 text-label-small font-bold">
          <CopyIcon size={16} /> 메시지 복사
        </p>
      </div>
      <Ghost size={72} mood="happy" className="mt-2 ml-3" />
    </div>
  );
}

/** 온보딩 3페이지 */
export default function Onboarding() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const s = STEPS[step];
  const last = step === STEPS.length - 1;
  const go = (how: "skip" | "finish" = "finish") => {
    track("Onboarding Complete", { how, step: step + 1 });
    router.push("/home");
  };

  // 좌우로 밀어서 넘기기 (가로로 50px 넘게, 세로보다 가로 이동이 클 때만)
  const touch = useRef<{ x: number; y: number } | null>(null);
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy)) return;
    if (dx < 0) setStep((n) => Math.min(n + 1, STEPS.length - 1));
    else setStep((n) => Math.max(n - 1, 0));
  };

  return (
    <main
      className="flex min-h-dvh flex-col px-6 pb-10 pt-4"
      onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
      onTouchEnd={onTouchEnd}
    >
      <header className="flex items-center justify-between">
        <Logo />
        <button className="text-body-medium font-medium text-neutral-tertiary" onClick={() => go("skip")}>
          건너뛰기
        </button>
      </header>

      <div key={step} className={`mt-2 flex h-80 animate-fadeIn flex-col justify-center ${step > 0 ? "pt-6" : ""}`}>
        {step === 0 && <Illustration1 />}
        {step === 1 && <Illustration2 />}
        {step === 2 && <Illustration3 />}
      </div>

      <section className="mt-6">
        <h1 className="title whitespace-pre-line">{s.title}</h1>
        <p className="mt-3 text-body-medium leading-normal text-neutral-tertiary">{s.body}</p>
      </section>

      <div className="mt-auto flex justify-center pt-4" aria-label={`${step + 1} / ${STEPS.length}`}>
        {STEPS.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`${i + 1}번째 안내로 이동`}
            aria-current={i === step}
            onClick={() => setStep(i)}
            className="flex h-6 items-center px-1"
          >
            <span
              className={`h-1.5 rounded-full transition-all ${i === step ? "w-5 bg-fg-brand-primary" : "w-1.5 bg-fg-neutral-subtle"}`}
            />
          </button>
        ))}
      </div>

      <button className="btn-primary mt-4" onClick={() => (last ? go("finish") : setStep(step + 1))}>
        {s.cta}
      </button>
    </main>
  );
}
