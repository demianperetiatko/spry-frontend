import type { Meta, StoryObj } from '@storybook/react-vite';
import TrendValue from '../components/TrendValue/TrendValue';

const meta: Meta<typeof TrendValue> = {
  title: 'Components/TrendValue',
  component: TrendValue,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    isPositive: {
      control: 'boolean',
    },
    arrowSize: {
      control: { type: 'number', min: 12, max: 24 },
    },
  },
};

export default meta;
type Story = StoryObj<typeof TrendValue>;

export const PositiveIncrease: Story = {
  args: {
    change: '+15%',
    isPositive: true,
  },
};

export const NegativeDecrease: Story = {
  args: {
    change: '-8%',
    isPositive: false,
  },
};

export const PositiveDecrease: Story = {
  args: {
    change: '-5%',
    isPositive: true,
  },
};

export const NegativeIncrease: Story = {
  args: {
    change: '+12%',
    isPositive: false,
  },
};

export const NoChange: Story = {
  args: {
    change: '0%',
    isPositive: true,
  },
};

export const LargeArrow: Story = {
  args: {
    change: '+25%',
    isPositive: true,
    arrowSize: 24,
  },
};

export const SmallArrow: Story = {
  args: {
    change: '+5%',
    isPositive: true,
    arrowSize: 12,
  },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <div
          style={{ fontSize: '12px', color: '#737373', marginBottom: '4px' }}
        >
          Positive Up
        </div>
        <TrendValue change="+15%" isPositive={true} />
      </div>
      <div style={{ textAlign: 'center' }}>
        <div
          style={{ fontSize: '12px', color: '#737373', marginBottom: '4px' }}
        >
          Positive Down
        </div>
        <TrendValue change="-8%" isPositive={true} />
      </div>
      <div style={{ textAlign: 'center' }}>
        <div
          style={{ fontSize: '12px', color: '#737373', marginBottom: '4px' }}
        >
          Negative Up
        </div>
        <TrendValue change="+12%" isPositive={false} />
      </div>
      <div style={{ textAlign: 'center' }}>
        <div
          style={{ fontSize: '12px', color: '#737373', marginBottom: '4px' }}
        >
          Negative Down
        </div>
        <TrendValue change="-5%" isPositive={false} />
      </div>
      <div style={{ textAlign: 'center' }}>
        <div
          style={{ fontSize: '12px', color: '#737373', marginBottom: '4px' }}
        >
          Neutral
        </div>
        <TrendValue change="0%" isPositive={true} />
      </div>
    </div>
  ),
};

export const InContext: Story = {
  render: () => (
    <div
      style={{
        background: '#fff',
        padding: '20px',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        width: '200px',
      }}
    >
      <div style={{ color: '#737373', fontSize: '12px' }}>Revenue</div>
      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          gap: '8px',
          marginTop: '4px',
        }}
      >
        <span style={{ fontSize: '24px', fontWeight: '600' }}>$45,230</span>
        <TrendValue change="+12.5%" isPositive={true} />
      </div>
      <div style={{ color: '#919191', fontSize: '12px', marginTop: '4px' }}>
        vs last month
      </div>
    </div>
  ),
};
