import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import StepLoading from "./StepLoading";
import { loadingSteps } from "@/lib/loadingSteps";

const meta = {
  title: "App/StepLoading",
  component: StepLoading,
  tags: ["autodocs"],
  args: { steps: ["취향을 정리하고 있어요…", "선물을 찾는 중이에요…"], intervalMs: 600_000 /* 비주얼 테스트에서 문구가 바뀌어 흔들리지 않게 사실상 멈춰 둔다 */ },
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
/** 채팅에 쓴 상품 종류·취향 키워드까지 반영 */
export const WithChatKeywords: Story = {
  args: {
    steps: loadingSteps(
      { occasion: "생일", relation: "연인", gender: null, budget: null },
      "미니멀하고 감성적인 디퓨저면 좋겠어요. 3만원 정도",
    ),
  },
};
