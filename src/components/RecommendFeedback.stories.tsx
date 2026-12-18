import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import RecommendFeedback from "./RecommendFeedback";

const meta = {
  title: "App/RecommendFeedback",
  component: RecommendFeedback,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-[calc(100vw-2rem)] max-w-[390px]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof RecommendFeedback>;
export default meta;
type Story = StoryObj<typeof meta>;

/** 처음 상태: 질문과 두 버튼만 보인다 */
export const Default: Story = {};
/** 도움됐어요를 누르면 입력창이 펼쳐진다. 글을 비워 두고도 보낼 수 있다 */
export const Helpful: Story = { args: { defaultChoice: "helpful" } };
export const Unhelpful: Story = { args: { defaultChoice: "unhelpful" } };
/** 아쉬운 이유 칩을 여러 개 고른 상태 */
export const UnhelpfulWithReasons: Story = {
  args: { defaultChoice: "unhelpful", defaultReasons: ["taste", "budget"] },
};
/** 이유 칩 3개를 모두 고른 상태: 한 줄로 가로 스크롤된다 */
export const AllReasons: Story = {
  args: { defaultChoice: "unhelpful", defaultReasons: ["taste", "compare", "budget"] },
};
/** 의견을 쓴 상태 */
export const WithText: Story = {
  args: { defaultChoice: "unhelpful", defaultText: "추천이 다 비슷비슷해서 고르기 어려웠어요." },
};
/** 200자를 다 채운 상태 */
export const MaxLength: Story = {
  args: { defaultChoice: "unhelpful", defaultText: "아쉬워요. ".repeat(40).slice(0, 200) },
};
export const Sent: Story = { args: { defaultSent: true } };
