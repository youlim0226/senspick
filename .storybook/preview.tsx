import type { Preview } from "@storybook/nextjs-vite";
// 실제 앱과 같은 토큰(DESIGN.md → globals.css)이 적용되도록 그대로 불러온다
import "../src/app/globals.css";

const preview: Preview = {
  parameters: {
    layout: "centered",
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: { disabled: true },
    a11y: { test: "todo" },
  },
  decorators: [
    (Story) => (
      <div className="font-sans text-foreground">
        <Story />
      </div>
    ),
  ],
};

export default preview;
