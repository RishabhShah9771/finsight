import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CurrencyAmount } from "./CurrencyAmount";

const meta = {
  title: "UI/CurrencyAmount",
  component: CurrencyAmount,

  argTypes: {
    amountInCents: {
      control: {
        type: "number",
        step: 1,
      },
      description: "Financial amount in Canadian cents",
    },
  },
} satisfies Meta<typeof CurrencyAmount>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Positive: Story = {
  args: {
    amountInCents: 123456,
  },
};

export const Negative: Story = {
  args: {
    amountInCents: -2500,
  },
};

export const Zero: Story = {
  args: {
    amountInCents: 0,
  },
};
