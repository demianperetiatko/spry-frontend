import type { Meta, StoryObj } from '@storybook/react';
import KPICard from '../components/features/KPICard/KPICard';

const meta = {
  title: 'Features/KPICard',
  component: KPICard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    typeValue: {
      control: 'select',
      options: ['time', 'percent', 'count', 'currency'],
    },
    isPositive: { control: 'boolean' },
    isLoading: { control: 'boolean' },
    title: { control: 'text' },
    value: { control: 'number' },
    change: { control: 'text' },
    currency: { control: 'text' },
    keyValue: { control: 'text' },
    tooltipPlacement: {
      control: 'select',
      options: ['top', 'bottom', 'left', 'right'],
    },
  },
} satisfies Meta<typeof KPICard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Total Users',
    value: 15420,
    typeValue: 'count',
    change: '+12%',
    isPositive: true,
  },
};

export const TimeValue: Story = {
  args: {
    title: 'Average Session',
    value: 3600,
    typeValue: 'time',
    change: '-5%',
    isPositive: false,
  },
};

export const CurrencyValue: Story = {
  args: {
    title: 'Total Revenue',
    value: 45000,
    typeValue: 'currency',
    currency: 'USD',
    change: '+24%',
    isPositive: true,
  },
};

export const Loading: Story = {
  args: {
    isLoading: true,
  },
};

export const NeedsSetup: Story = {
  args: {
    title: 'Meeting Costs',
    typeValue: 'currency',
  },
};
