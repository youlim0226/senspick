import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import GiftCard from "./GiftCard";
import { getProduct } from "@/lib/products";

const product = getProduct("p01")!;

/** 추천 결과 카드. 선택 전과 선택 후의 글자 폭이 같아서, 눌러도 설명의 줄바꿈 위치가 바뀌지 않는다. */
const meta = {
  title: "App/GiftCard",
  component: GiftCard,
  tags: ["autodocs"],
  args: {
    product,
    rec: {
      product_id: product.id,
      reason_tag: "집들이 추천",
      one_line_pitch: product.summary,
      delivery_note: "",
      comparison_point: "",
    },
    onToggle: () => {},
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof GiftCard>;
export default meta;
type Story = StoryObj<typeof meta>;

/** 선택 전. 회색 1px 테두리 */
export const Default: Story = {};
/** 비교용으로 담은 상태. 파란 2px 테두리와 체크 배지 */
export const Selected: Story = { args: { selected: true } };
export const Focus: Story = { parameters: { pseudo: { focusVisible: true } } };
/** onToggle이 없으면 체크 배지 없이 상품 상세로 가는 링크가 된다 */
export const AsLink: Story = { args: { onToggle: undefined, rec: undefined } };
