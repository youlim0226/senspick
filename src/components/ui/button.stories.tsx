import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ArrowRightIcon, LoaderCircleIcon, PlusIcon } from "lucide-react";
import { Button } from "./button";

const meta = {
  title: "UI/Button",
  component: Button,
  tags: ["autodocs"],
  args: { children: "버튼" },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "outline", "secondary", "ghost", "destructive", "link"],
    },
    size: {
      control: "select",
      options: ["default", "xs", "sm", "lg", "icon", "icon-xs", "icon-sm", "icon-lg"],
    },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

// ── variant ──
export const Default: Story = {};
export const Outline: Story = { args: { variant: "outline" } };
export const Secondary: Story = { args: { variant: "secondary" } };
export const Ghost: Story = { args: { variant: "ghost" } };
export const Destructive: Story = { args: { variant: "destructive" } };
export const Link: Story = { args: { variant: "link" } };

// ── size ──
export const ExtraSmall: Story = { args: { size: "xs" } };
export const Small: Story = { args: { size: "sm" } };
export const Large: Story = { args: { size: "lg" } };
export const Icon: Story = {
  args: { size: "icon", "aria-label": "추가", children: <PlusIcon /> },
};
export const WithIcon: Story = {
  args: {
    children: (
      <>
        다음
        <ArrowRightIcon data-icon="inline-end" />
      </>
    ),
  },
};

// ── state ──
export const Hover: Story = { parameters: { pseudo: { hover: true } } };
export const Focus: Story = { parameters: { pseudo: { focusVisible: true } } };
export const Active: Story = { parameters: { pseudo: { active: true } } };
export const Disabled: Story = { args: { disabled: true } };
export const Invalid: Story = { args: { "aria-invalid": true, variant: "outline" } };
export const Loading: Story = {
  args: {
    disabled: true,
    children: (
      <>
        <LoaderCircleIcon className="animate-spin" data-icon="inline-start" />
        불러오는 중
      </>
    ),
  },
};
