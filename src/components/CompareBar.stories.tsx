import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import CompareBar from "./CompareBar";

const meta = {
  title: "App/CompareBar",
  component: CompareBar,
  tags: ["autodocs"],
  args: { count: 0, onOpen: () => {} },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CompareBar>;
export default meta;
type Story = StoryObj<typeof meta>;

/** 아직 담은 상품이 없다. 버튼은 비활성 */
export const Empty: Story = {};
/** 1개만 담아서 아직 비교할 수 없다. 버튼은 비활성 */
export const One: Story = { args: { count: 1 } };
/** 2개부터 비교할 수 있다 */
export const Ready: Story = { args: { count: 2 } };
/** 최대 4개를 모두 담았다 */
export const Full: Story = { args: { count: 4 } };
export const Focus: Story = { args: { count: 2 }, parameters: { pseudo: { focusVisible: true } } };
