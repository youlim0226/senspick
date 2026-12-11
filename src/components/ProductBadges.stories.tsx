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
