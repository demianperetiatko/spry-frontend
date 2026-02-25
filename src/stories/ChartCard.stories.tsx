import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChartCard } from '../components/ChartCard/ChartCard';
import { ChartHeader } from '../components/ChartHeader/ChartHeader';
import { ChartLegend } from '../components/ChartLegend/ChartLegend';
import Button from '../components/forms/Button/Button/Button';

const meta: Meta<typeof ChartCard> = {
  title: 'Components/ChartCard',
  component: ChartCard,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ChartCard>;

export const Default: Story = {
  args: {
    children: (
      <div style={{ padding: '20px' }}>
        <h3 style={{ margin: 0 }}>Chart Title</h3>
        <p>Chart content goes here</p>
      </div>
    ),
  },
};

export const WithHeader: Story = {
  render: () => (
    <ChartCard>
      <ChartHeader
        title="Monthly Revenue"
        actions={
          <Button onClick={() => {}} variant="tertiary" size="small">
            View Details
          </Button>
        }
      />
      <div
        style={{
          padding: '20px',
          height: '200px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#f8f8f9',
        }}
      >
        Chart visualization would go here
      </div>
    </ChartCard>
  ),
};

export const WithLegend: Story = {
  render: () => (
    <ChartCard>
      <ChartHeader title="Sales by Category" />
      <div
        style={{
          padding: '20px',
          height: '200px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#f8f8f9',
        }}
      >
        Chart visualization would go here
      </div>
      <div style={{ padding: '16px' }}>
        <ChartLegend
          items={[
            { label: 'Electronics', color: '#165dff' },
            { label: 'Clothing', color: '#14c9c9' },
            { label: 'Food', color: '#f7ba1e' },
          ]}
        />
      </div>
    </ChartCard>
  ),
};

export const KPICard: Story = {
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '16px',
      }}
    >
      <ChartCard>
        <div style={{ padding: '20px' }}>
          <div
            style={{ color: '#737373', fontSize: '12px', marginBottom: '8px' }}
          >
            Total Revenue
          </div>
          <div style={{ fontSize: '32px', fontWeight: '600' }}>$124,500</div>
          <div style={{ color: '#52c41a', fontSize: '14px', marginTop: '4px' }}>
            +12.5% vs last month
          </div>
        </div>
      </ChartCard>
      <ChartCard>
        <div style={{ padding: '20px' }}>
          <div
            style={{ color: '#737373', fontSize: '12px', marginBottom: '8px' }}
          >
            Active Users
          </div>
          <div style={{ fontSize: '32px', fontWeight: '600' }}>8,234</div>
          <div style={{ color: '#52c41a', fontSize: '14px', marginTop: '4px' }}>
            +5.2% vs last month
          </div>
        </div>
      </ChartCard>
      <ChartCard>
        <div style={{ padding: '20px' }}>
          <div
            style={{ color: '#737373', fontSize: '12px', marginBottom: '8px' }}
          >
            Conversion Rate
          </div>
          <div style={{ fontSize: '32px', fontWeight: '600' }}>3.24%</div>
          <div style={{ color: '#cf1322', fontSize: '14px', marginTop: '4px' }}>
            -0.8% vs last month
          </div>
        </div>
      </ChartCard>
    </div>
  ),
};

export const FullDashboardCard: Story = {
  render: () => (
    <ChartCard>
      <ChartHeader
        title={
          <div>
            <div style={{ fontSize: '16px', fontWeight: '500' }}>
              Weekly Performance
            </div>
            <div
              style={{
                fontSize: '12px',
                color: '#737373',
                fontWeight: 'normal',
              }}
            >
              Dec 23 - Dec 30, 2025
            </div>
          </div>
        }
        actions={
          <div style={{ display: 'flex', gap: '8px' }}>
            <Button onClick={() => {}} variant="tertiary" size="small">
              Export
            </Button>
            <Button onClick={() => {}} variant="secondary" size="small">
              Filter
            </Button>
          </div>
        }
      />
      <div
        style={{
          padding: '20px',
          height: '300px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#f8f8f9',
        }}
      >
        <span style={{ color: '#737373' }}>Chart visualization area</span>
      </div>
      <div style={{ padding: '16px', borderTop: '1px solid #e3e3e5' }}>
        <ChartLegend
          items={[
            { label: 'This week', color: '#165dff' },
            { label: 'Last week', color: '#165dff', borderColor: '#165dff' },
          ]}
        />
      </div>
    </ChartCard>
  ),
};
