import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChartHeader } from '../components/ChartHeader/ChartHeader';
import Button from '../components/forms/Button/Button/Button';
import Select from '../components/forms/Select/Select';

const meta: Meta<typeof ChartHeader> = {
  title: 'Components/ChartHeader',
  component: ChartHeader,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ChartHeader>;

export const Default: Story = {
  args: {
    title: 'Chart Title',
  },
};

export const WithStringTitle: Story = {
  args: {
    title: 'Monthly Revenue Report',
  },
};

export const WithActions: Story = {
  args: {
    title: 'Sales Overview',
    actions: (
      <Button onClick={() => {}} variant="tertiary" size="small">
        View All
      </Button>
    ),
  },
};

export const WithMultipleActions: Story = {
  args: {
    title: 'Performance Metrics',
    actions: (
      <div style={{ display: 'flex', gap: '8px' }}>
        <Button
          onClick={() => {}}
          variant="tertiary"
          size="small"
          icon="RiDownloadLine"
        >
          Export
        </Button>
        <Button onClick={() => {}} variant="secondary" size="small">
          Filter
        </Button>
      </div>
    ),
  },
};

export const WithSelect: Story = {
  render: () => (
    <ChartHeader
      title="Revenue by Period"
      actions={
        <div style={{ width: '150px' }}>
          <Select
            options={[
              { value: '7d', label: 'Last 7 days' },
              { value: '30d', label: 'Last 30 days' },
              { value: '90d', label: 'Last 90 days' },
            ]}
            value={{ value: '30d', label: 'Last 30 days' }}
            onChange={() => {}}
          />
        </div>
      }
    />
  ),
};

export const WithRichTitle: Story = {
  args: {
    title: (
      <div>
        <div style={{ fontSize: '16px', fontWeight: '500' }}>
          Weekly Overview
        </div>
        <div
          style={{
            fontSize: '12px',
            color: '#737373',
            fontWeight: 'normal',
            marginTop: '2px',
          }}
        >
          Updated 5 minutes ago
        </div>
      </div>
    ),
    actions: (
      <Button
        onClick={() => {}}
        variant="tertiary"
        size="small"
        icon="RiRefreshLine"
      >
        Refresh
      </Button>
    ),
  },
};

export const WithBadge: Story = {
  args: {
    title: (
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span>Active Users</span>
        <span
          style={{
            background: '#52c41a',
            color: '#fff',
            padding: '2px 8px',
            borderRadius: '12px',
            fontSize: '12px',
          }}
        >
          Live
        </span>
      </div>
    ),
  },
};
