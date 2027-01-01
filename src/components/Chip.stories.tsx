import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Chip from "./Chip";

const meta = {
  title: "App/Chip",
  component: Chip,
  tags: ["autodocs"],
  args: { label: "생일" },
} satisfies Meta<typeof Chip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** 핵심 선택: chip-primary */
export const Selected: Story = { args: { active: true } };
/** 한 단계 약한 선택: chip-secondary */
export const SelectedSecondary: Story = { args: { active: true, tone: "secondary" } };
/** 버튼과 구분되는 작은 칩(하위 선택용) */
export const SmallSecondary: Story = { args: { active: true, tone: "secondary", size: "sm" } };
/** 가장 약한 하위 선택: chip-neutral (회색) */
export const SelectedNeutral: Story = { args: { active: true, tone: "neutral" } };
/** 입력 힌트 칩: 글자를 medium으로 */
export const Medium: Story = { args: { label: "먹을 걸로", weight: "medium" } };
export const MediumSelected: Story = { args: { label: "먹을 걸로", weight: "medium", tone: "secondary", active: true } };
