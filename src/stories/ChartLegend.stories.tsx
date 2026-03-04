import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChartLegend } from '../components/ChartLegend/ChartLegend';

const meta: Meta<typeof ChartLegend> = {
  title: 'Components/ChartLegend',
  component: ChartLegend,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ChartLegend>;

export const Default: Story = {
  args: {
    items: [
      { label: 'Series A', color: '#165dff' },
      { label: 'Series B', color: '#14c9c9' },
      { label: 'Series C', color: '#f7ba1e' },
    ],
  },
};

export const TwoItems: Story = {
  args: {
    items: [
      { label: 'Revenue', color: '#165dff' },
      { label: 'Expenses', color: '#cf1322' },
    ],
  },
};

export const WithBorderColor: Story = {
  args: {
    items: [
      { label: 'Current Period', color: '#165dff' },
      {
        label: 'Previous Period',
        color: 'transparent',
        borderColor: '#165dff',
      },
    ],
  },
};

export const ManyItems: Story = {
  args: {
    items: [
      { label: 'Electronics', color: '#165dff' },
      { label: 'Clothing', color: '#14c9c9' },
      { label: 'Food', color: '#f7ba1e' },
      { label: 'Books', color: '#52c41a' },
      { label: 'Sports', color: '#cf1322' },
      { label: 'Home', color: '#722ed1' },
    ],
  },
};

export const StatusLegend: Story = {
  args: {
    items: [
      { label: 'Completed', color: '#52c41a' },
      { label: 'In Progress', color: '#f7ba1e' },
      { label: 'Failed', color: '#cf1322' },
      { label: 'Pending', color: '#737373' },
    ],
  },
};

export const ChartColors: Story = {
  args: {
    items: [
      { label: 'Chart 1', color: '#165dff' },
      { label: 'Chart 2', color: '#14c9c9' },
      { label: 'Chart 3', color: '#f7ba1e' },
    ],
  },
};

export const InContext: Story = {
  render: () => (
    <div
      style={{
        background: '#fff',
        padding: '20px',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        width: '400px',
      }}
    >
      <div
        style={{
          height: '200px',
          background: '#f8f8f9',
          borderRadius: '4px',
          marginBottom: '16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span style={{ color: '#737373' }}>Chart Area</span>
      </div>
      <ChartLegend
        items={[
          { label: 'This month', color: '#165dff' },
          { label: 'Last month', color: '#14c9c9' },
          { label: 'Target', color: '#f7ba1e', borderColor: '#f7ba1e' },
        ]}
      />
    </div>
  ),
};
