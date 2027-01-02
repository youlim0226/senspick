import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Ghost from "./Ghost";

const meta = {
  title: "App/Ghost",
  component: Ghost,
  tags: ["autodocs"],
  args: { size: 160 },
} satisfies Meta<typeof Ghost>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Happy: Story = { args: { mood: "happy" } };
/** 선물을 찾는 동안: 둥둥 떠서 두리번거린다 */
export const Searching: Story = { args: { size: 34, motion: "search" } };
/** 결과가 나왔을 때: 한 번 천천히 폴짝 뛴다 */
export const Hop: Story = { args: { size: 34, motion: "hop" } };
/** 비교 보드의 "피키의 한 줄": 둥둥 떠서 가끔 눈을 깜빡인다 */
export const Blinking: Story = { args: { size: 36, motion: "blink" } };
/** 온보딩 첫 화면: 제자리에 둥둥 떠 있다 */
export const Floating: Story = { args: { motion: "float" } };
