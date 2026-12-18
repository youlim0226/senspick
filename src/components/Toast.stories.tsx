import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Toast from "./Toast";

const meta = {
  title: "App/Toast",
  component: Toast,
  tags: ["autodocs"],
  args: { message: "최대 4개까지 담을 수 있어요. 다른 상품을 담으려면 하나를 빼 주세요" },
} satisfies Meta<typeof Toast>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** message가 null이면 아무것도 보이지 않는다 */
export const Hidden: Story = { args: { message: null } };
