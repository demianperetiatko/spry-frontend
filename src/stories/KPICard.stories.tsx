import type { Meta, StoryObj } from '@storybook/react';
import KPICard from '../components/features/KPICard/KPICard';
import analyticsData from '../content/analytics.json';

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
    keyValue: {
      control: 'select',
      options: Object.keys(analyticsData.tooltips),
    },
    tooltipPlacement: {
      control: 'select',
      options: ['top', 'bottom', 'left', 'right'],
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: '200px' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof KPICard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Deep work',
    value: 15420,
    typeValue: 'count',
    keyValue: 'deep_work',
    change: '+12%',
    isPositive: true,
  },
};

export const TimeValue: Story = {
  args: {
    title: 'Meetings time',
    keyValue: 'meetings_time',
    value: 3600,
    typeValue: 'time',
    change: '-5%',
    isPositive: false,
  },
};

export const CurrencyValue: Story = {
  args: {
    title: 'Total Coast',
    keyValue: 'total_cost',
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
    keyValue: 'avg_cost_per_member',
    typeValue: 'currency',
  },
};
