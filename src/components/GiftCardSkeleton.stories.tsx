import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import GiftCardSkeleton from "./GiftCardSkeleton";

const meta = {
  title: "App/GiftCardSkeleton",
  component: GiftCardSkeleton,
  tags: ["autodocs"],
} satisfies Meta<typeof GiftCardSkeleton>;
export default meta;
type Story = StoryObj<typeof meta>;

/** 로딩 상태: 추천 카드가 올 자리를 pulse로 표시한다 */
export const Loading: Story = {};

export const List: Story = {
  render: () => (
    <div className="space-y-2.5">
      <GiftCardSkeleton />
      <GiftCardSkeleton />
      <GiftCardSkeleton />
    </div>
  ),
};
