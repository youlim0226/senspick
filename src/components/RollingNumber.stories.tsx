import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import RollingNumber from "./RollingNumber";

const meta = {
  title: "App/RollingNumber",
  component: RollingNumber,
  tags: ["autodocs"],
  args: { value: 2 },
} satisfies Meta<typeof RollingNumber>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** 눌러서 늘리고 줄여 본다 */
export const Interactive: Story = {
  render: function Render() {
    const [n, setN] = useState(1);
    return (
      <div className="flex items-center gap-2">
        <button type="button" className="chip" onClick={() => setN(Math.max(0, n - 1))}>
          빼기
        </button>
        <RollingNumber value={n} />
        <button type="button" className="chip" onClick={() => setN(Math.min(4, n + 1))}>
          담기
        </button>
      </div>
    );
  },
};
