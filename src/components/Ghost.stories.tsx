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
/** 결과가 나왔을 때: 웃으며 한 번 천천히 폴짝 뛴다 */
export const Cheer: Story = { args: { size: 34, mood: "happy", motion: "cheer" } };
/** 온보딩 첫 화면: 아래에서 올라온 뒤 둥둥 뜬다 */
export const Hello: Story = { args: { motion: "hello" } };
