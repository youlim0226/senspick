import type { Meta, StoryObj } from "@storybook/nextjs-vite";

/** 앱 화면 카드. Figma의 Card 컴포넌트(Selected=false/true)와 같다. */
const meta = {
  title: "App/Card",
  parameters: { layout: "padded" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const body = (
  <>
    <p className="text-label-large font-bold">상품 이름</p>
    <p className="mt-2 text-body-medium text-neutral-tertiary">추천 사유를 한 줄로 보여줘요</p>
  </>
);

export const Default: Story = { render: () => <div className="card p-4">{body}</div> };
export const Selected: Story = { render: () => <div className="rounded-(--ds-card-radius) border-2 border-card-border-selected bg-card-fg-default p-4">{body}</div> };
