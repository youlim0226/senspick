import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Badge } from "./badge";
import { Button } from "./button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./card";

const meta = {
  title: "UI/Card",
  component: Card,
  tags: ["autodocs"],
  argTypes: { size: { control: "inline-radio", options: ["default", "sm"] } },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>기본 카드</CardTitle>
        <CardDescription>제목, 설명, 본문으로 구성돼요.</CardDescription>
      </CardHeader>
      <CardContent>카드 본문 영역입니다.</CardContent>
    </Card>
  ),
};

export const Small: Story = {
  args: { size: "sm" },
  render: Default.render,
};

export const WithActionAndFooter: Story = {
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>액션 + 푸터</CardTitle>
        <CardDescription>오른쪽 상단 액션과 하단 버튼.</CardDescription>
        <CardAction>
          <Badge variant="secondary">NEW</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>핵심 내용을 보여주는 영역이에요.</CardContent>
      <CardFooter>
        <Button size="sm">선택하기</Button>
      </CardFooter>
    </Card>
  ),
};
