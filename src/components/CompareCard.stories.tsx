import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import CompareCard from "./CompareCard";
import { getProduct } from "@/lib/products";

const product = getProduct("p01")!;

/** 비교 보드의 상품 카드. 화면 너비를 바꾸면 카드 폭·이미지·여백이 기기별 토큰 값으로 달라진다. */
const meta = {
  title: "App/CompareCard",
  component: CompareCard,
  tags: ["autodocs"],
  args: {
    product,
    rec: {
      product_id: product.id,
      reason_tag: "집들이 추천",
      one_line_pitch: product.summary,
      delivery_note: "",
      comparison_point: "군더더기 없이 깔끔해서 취향을 덜 타요",
    },
    onToggle: () => {},
  },
  decorators: [
    (Story) => (
      <div className="grid w-(--ds-compare-card-width-max)">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CompareCard>;
export default meta;
type Story = StoryObj<typeof meta>;

/** 선택 전. 회색 1px 테두리 */
export const Default: Story = {};
/** 선택한 상태. 파란 2px 테두리와 체크 배지 */
export const Selected: Story = { args: { selected: true } };
export const Focus: Story = { parameters: { pseudo: { focusVisible: true } } };
