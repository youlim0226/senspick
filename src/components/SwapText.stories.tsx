import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import SwapText from "./SwapText";

const meta = {
  title: "App/SwapText",
  component: SwapText,
  tags: ["autodocs"],
  args: { text: "친구에게 어울리는 선물을 찾는 중이에요…" },
} satisfies Meta<typeof SwapText>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** 아직 문구가 없을 때 */
export const Placeholder: Story = { args: { text: null, placeholder: "고르는 중이에요…" } };
/** 눌러서 바뀌는 모습을 본다 */
export const Rise: Story = {
  render: function Render() {
    const [on, setOn] = useState(false);
    return (
      <button type="button" className="chip" onClick={() => setOn(!on)}>
        <SwapText enter="rise" text={on ? "올리브오일이 딱 맞아요." : "드립백이 딱 맞아요."} className="inline-block" />
      </button>
    );
  },
};
