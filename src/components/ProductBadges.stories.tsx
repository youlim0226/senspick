import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import ProductBadges from "./ProductBadges";

const meta = {
  title: "App/ProductBadges",
  component: ProductBadges,
  tags: ["autodocs"],
} satisfies Meta<typeof ProductBadges>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Brand: Story = { args: { badges: [{ text: "#미니멀 취향 저격", tone: "brand" }] } };
export const Neutral: Story = { args: { badges: [{ text: "가장 저렴", tone: "neutral" }] } };
export const Mixed: Story = {
  args: {
    badges: [
      { text: "#먹거리 선물", tone: "brand" },
      { text: "가장 저렴", tone: "neutral" },
      { text: "일반 택배", tone: "neutral" },
    ],
  },
};
export const Empty: Story = { args: { badges: [] } };

const narrow = [
  (Story: () => JSX.Element) => (
    <div className="w-40">
      <Story />
    </div>
  ),
];
/** 비교 보드 2열 카드처럼 좁은 폭: 최대 2개, 한 줄에 나란히. 긴 추천 사유 뱃지는 말줄임으로 줄어든다 */
export const InlineTwo: Story = {
  decorators: narrow,
  args: {
    inline: true,
    max: 2,
    badges: [
      { text: "#미니멀 취향 저격", tone: "brand" },
      { text: "가장 저렴", tone: "neutral" },
      { text: "일반 택배", tone: "neutral" },
    ],
  },
};
export const InlineOne: Story = {
  decorators: narrow,
  args: { inline: true, max: 2, badges: [{ text: "#미니멀 취향 저격", tone: "brand" }] },
};
