import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Input } from "./input";

const meta = {
  title: "UI/Input",
  component: Input,
  tags: ["autodocs"],
  args: { placeholder: "기본 (placeholder)" },
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithValue: Story = { args: { defaultValue: "값이 들어 있는 입력" } };
export const Hover: Story = { parameters: { pseudo: { hover: true } } };
export const Focus: Story = { parameters: { pseudo: { focusVisible: true } } };
export const Disabled: Story = { args: { disabled: true, placeholder: "disabled" } };
export const ReadOnly: Story = { args: { readOnly: true, defaultValue: "읽기 전용" } };
export const Invalid: Story = { args: { "aria-invalid": true, defaultValue: "잘못된 값" } };
export const Password: Story = { args: { type: "password", placeholder: "type=password" } };
export const File: Story = { args: { type: "file" } };
