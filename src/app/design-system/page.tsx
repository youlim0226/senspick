"use client";

import { useState, type ReactNode } from "react";
import { ArrowRightIcon, CheckIcon, LoaderCircleIcon, PlusIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

const BUTTON_VARIANTS = ["default", "secondary", "outline", "ghost", "destructive", "link"] as const;
const BUTTON_SIZES = ["xs", "sm", "default", "lg"] as const;
const BADGE_VARIANTS = ["default", "secondary", "outline", "destructive", "ghost", "link"] as const;

function Section({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-extrabold">{title}</h2>
      {note && <p className="mt-1 text-sm text-muted-foreground">{note}</p>}
      <div className="mt-4 space-y-5">{children}</div>
    </section>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="mb-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">{label}</p>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
    </div>
  );
}

/** shadcn/ui 컴포넌트를 variant·상태별로 모아 보는 페이지 */
export default function DesignSystem() {
  const [open, setOpen] = useState(false);

  return (
    <main className="px-5 pt-10 pb-20">
      <h1 className="title">디자인 시스템</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        shadcn/ui (base-nova · Base UI) 컴포넌트: Button · Input · Card · Badge · Dialog
      </p>

      {/* ───────── Button ───────── */}
      <Section title="Button" note="variant × size, 그리고 상태별">
        <Row label="variant">
          {BUTTON_VARIANTS.map((v) => (
            <Button key={v} variant={v}>
              {v}
            </Button>
          ))}
        </Row>
        <Row label="size">
          {BUTTON_SIZES.map((s) => (
            <Button key={s} size={s}>
              {s}
            </Button>
          ))}
        </Row>
        <Row label="icon size">
          <Button size="icon-xs" aria-label="추가"><PlusIcon /></Button>
          <Button size="icon-sm" aria-label="추가"><PlusIcon /></Button>
          <Button size="icon" aria-label="추가"><PlusIcon /></Button>
          <Button size="icon-lg" aria-label="추가"><PlusIcon /></Button>
        </Row>
        <Row label="with icon">
          <Button><PlusIcon data-icon="inline-start" />추가</Button>
          <Button variant="outline">다음<ArrowRightIcon data-icon="inline-end" /></Button>
        </Row>
        <Row label="state: disabled">
          {BUTTON_VARIANTS.map((v) => (
            <Button key={v} variant={v} disabled>
              {v}
            </Button>
          ))}
        </Row>
        <Row label="state: loading">
          <Button disabled>
            <LoaderCircleIcon className="animate-spin" data-icon="inline-start" />
            불러오는 중
          </Button>
          <Button variant="outline" disabled>
            <LoaderCircleIcon className="animate-spin" data-icon="inline-start" />
            저장 중
          </Button>
        </Row>
      </Section>

      {/* ───────── Input ───────── */}
      <Section title="Input" note="기본 · placeholder · 값 · 비활성 · 오류 · type">
        <div className="space-y-3">
          <Input placeholder="기본 (placeholder)" />
          <Input defaultValue="값이 들어 있는 입력" />
          <Input placeholder="disabled" disabled />
          <Input defaultValue="읽기 전용" readOnly />
          <Input placeholder="aria-invalid (오류)" aria-invalid defaultValue="잘못된 값" />
          <Input type="password" placeholder="type=password" />
          <Input type="file" />
        </div>
      </Section>

      {/* ───────── Card ───────── */}
      <Section title="Card" note="default · sm · 액션 · 푸터">
        <Card>
          <CardHeader>
            <CardTitle>기본 카드</CardTitle>
            <CardDescription>제목, 설명, 본문으로 구성돼요.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>카드 본문 영역입니다.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>액션 + 푸터</CardTitle>
            <CardDescription>오른쪽 상단 액션과 하단 버튼.</CardDescription>
            <CardAction>
              <Badge variant="secondary">NEW</Badge>
            </CardAction>
          </CardHeader>
          <CardContent>
            <p>핵심 내용을 보여주는 영역이에요.</p>
          </CardContent>
          <CardFooter className="gap-2">
            <Button size="sm">확인</Button>
            <Button size="sm" variant="outline">취소</Button>
          </CardFooter>
        </Card>

        <Card size="sm">
          <CardHeader>
            <CardTitle>작은 카드 (size=sm)</CardTitle>
            <CardDescription>여백이 더 좁아요.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>컴팩트한 목록에 어울려요.</p>
          </CardContent>
        </Card>
      </Section>

      {/* ───────── Badge ───────── */}
      <Section title="Badge" note="variant · 아이콘 · 링크">
        <Row label="variant">
          {BADGE_VARIANTS.map((v) => (
            <Badge key={v} variant={v}>
              {v}
            </Badge>
          ))}
        </Row>
        <Row label="with icon">
          <Badge><CheckIcon data-icon="inline-start" />완료</Badge>
          <Badge variant="outline">상세<ArrowRightIcon data-icon="inline-end" /></Badge>
        </Row>
      </Section>

      {/* ───────── Dialog ───────── */}
      <Section title="Dialog" note="Base UI 기반: Trigger는 asChild 대신 render prop을 써요">
        <Row label="basic">
          <Dialog>
            <DialogTrigger render={<Button variant="outline" />}>다이얼로그 열기</DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>선물을 비교할까요?</DialogTitle>
                <DialogDescription>담은 선물 2개의 차이를 한 줄로 정리해 드려요.</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose render={<Button variant="outline" />}>닫기</DialogClose>
                <Button>비교하기</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </Row>

        <Row label="form · 닫기 버튼 없음">
          <Dialog>
            <DialogTrigger render={<Button />}>입력 받기</DialogTrigger>
            <DialogContent showCloseButton={false}>
              <DialogHeader>
                <DialogTitle>취향 한마디</DialogTitle>
                <DialogDescription>받는 분의 취향을 적어 주세요.</DialogDescription>
              </DialogHeader>
              <Input placeholder="예: 미니멀리스트예요" />
              <DialogFooter>
                <DialogClose render={<Button variant="outline" />}>취소</DialogClose>
                <DialogClose render={<Button />}>저장</DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </Row>

        <Row label="controlled (open 상태 제어)">
          <Button variant="secondary" onClick={() => setOpen(true)}>
            코드로 열기
          </Button>
          <Badge variant={open ? "default" : "outline"}>{open ? "open" : "closed"}</Badge>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>상태로 제어되는 다이얼로그</DialogTitle>
                <DialogDescription>open / onOpenChange로 열림 상태를 직접 관리해요.</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button onClick={() => setOpen(false)}>확인</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </Row>
      </Section>
    </main>
  );
}
