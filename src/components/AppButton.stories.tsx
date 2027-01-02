import type { Meta, StoryObj } from "@storybook/nextjs-vite";

/** 앱 화면 버튼 클래스(.btn-*). variant 이름은 Figma의 Button 컴포넌트와 같다. */
const meta = {
  title: "App/Button",
  parameters: { layout: "padded" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const label = "피키와 선물 고르기";

export const Brand: Story = { render: () => <button type="button" className="btn-primary">{label}</button> };
export const BrandDisabled: Story = { render: () => <button type="button" className="btn-primary" disabled>{label}</button> };
export const Outline: Story = { render: () => <button type="button" className="btn-outline">{label}</button> };
export const Toggle: Story = { render: () => <button type="button" className="btn-toggle" aria-pressed={false}>{label}</button> };
export const ToggleSelected: Story = { render: () => <button type="button" className="btn-toggle" data-active aria-pressed>{label}</button> };
export const Subtle: Story = { render: () => <button type="button" className="btn-subtle">{label}</button> };
export const SubtleDisabled: Story = { render: () => <button type="button" className="btn-subtle" disabled>{label}</button> };
