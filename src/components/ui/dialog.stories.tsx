import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./dialog";
import { Input } from "./input";

const meta = {
  title: "UI/Dialog",
  component: Dialog,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <div className="flex min-h-[420px] items-center justify-center">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Dialog>;
export default meta;
type Story = StoryObj<typeof meta>;

const Confirm = ({ showCloseButton = true }: { showCloseButton?: boolean }) => (
  <DialogContent showCloseButton={showCloseButton}>
    <DialogHeader>
      <DialogTitle>선물을 비교할까요?</DialogTitle>
      <DialogDescription>담은 선물 2개의 차이를 한 줄로 정리해 드려요.</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose render={<Button variant="outline" />}>닫기</DialogClose>
      <Button>비교하기</Button>
    </DialogFooter>
  </DialogContent>
);

// ── 닫힘: 트리거만 보이는 상태 ──
export const Closed: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>다이얼로그 열기</DialogTrigger>
      <Confirm />
    </Dialog>
  ),
};

// ── 열림 ──
export const Open: Story = {
  render: () => (
    <Dialog defaultOpen>
      <Confirm />
    </Dialog>
  ),
};

export const OpenWithoutCloseButton: Story = {
  render: () => (
    <Dialog defaultOpen>
      <Confirm showCloseButton={false} />
    </Dialog>
  ),
};

export const OpenWithForm: Story = {
  render: () => (
    <Dialog defaultOpen>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>취향 한마디</DialogTitle>
          <DialogDescription>받는 분의 취향을 적어 주세요.</DialogDescription>
        </DialogHeader>
        <Input placeholder="예: 커피를 좋아해요" />
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>취소</DialogClose>
          <Button>저장</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};
