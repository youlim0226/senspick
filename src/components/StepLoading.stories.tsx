import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import StepLoading from "./StepLoading";
import { loadingSteps } from "@/lib/loadingSteps";

const meta = {
  title: "App/StepLoading",
  component: StepLoading,
  tags: ["autodocs"],
  args: { steps: ["취향을 정리하고 있어요…", "선물을 찾는 중이에요…"], intervalMs: 1500 },
} satisfies Meta<typeof StepLoading>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** 사용자가 고른 상황·관계·성별·예산에 맞춘 문구 */
export const WithFilters: Story = {
  args: { steps: loadingSteps({ occasion: "집들이", relation: "친구", gender: "여자", budget: "2~3만원" }) },
};
/** 고른 조건이 없을 때 */
export const NoFilters: Story = {
  args: { steps: loadingSteps({ occasion: null, relation: null, gender: null, budget: null }) },
};
