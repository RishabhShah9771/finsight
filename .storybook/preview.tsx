import type { Preview } from "@storybook/nextjs-vite";
import { withThemeByDataAttribute } from "@storybook/addon-themes";

import "../src/app/globals.scss";

const preview: Preview = {
  parameters: {
    layout: "fullscreen",

    nextjs: {
      appDirectory: true,
    },
  },

  decorators: [
    withThemeByDataAttribute({
      themes: {
        light: "light",
        dark: "dark",
      },
      defaultTheme: "light",
      attributeName: "data-theme",
      parentSelector: "html",
    }),

    (Story) => (
      <div
        style={{
          backgroundColor: "var(--color-background)",
          color: "var(--color-text)",
          padding: "2rem",
          minHeight: "120px",
          width: "100%",
          display: "grid",
          placeItems: "center",
        }}
      >
        <Story />
      </div>
    ),
  ],

  tags: ["autodocs"],
};

export default preview;
