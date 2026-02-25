import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import Pill from '../components/Pill/Pill';

const meta: Meta<typeof Pill> = {
  title: 'Components/Pill',
  component: Pill,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    color: {
      control: 'select',
      options: ['default', 'error', 'success', 'info'],
    },
    variant: {
      control: 'select',
      options: ['default', 'outline'],
    },
    rounded: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Pill>;

export const Default: Story = {
  args: {
    label: 'Default',
    color: 'default',
  },
};

export const Success: Story = {
  args: {
    label: 'Active',
    color: 'success',
  },
};

export const Error: Story = {
  args: {
    label: 'Failed',
    color: 'error',
  },
};

export const Info: Story = {
  args: {
    label: 'Pending',
    color: 'info',
  },
};

export const Outline: Story = {
  args: {
    label: 'Outline Pill',
    color: 'default',
    variant: 'outline',
  },
};

export const Rounded: Story = {
  args: {
    label: 'Rounded',
    color: 'success',
    rounded: true,
  },
};

export const WithDelete: Story = {
  args: {
    label: 'Deletable',
    color: 'default',
    onDelete: fn(),
  },
};

export const AllColors: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      <Pill label="Default" color="default" />
      <Pill label="Success" color="success" />
      <Pill label="Error" color="error" />
      <Pill label="Info" color="info" />
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      <Pill label="Default" color="success" variant="default" />
      <Pill label="Outline" color="success" variant="outline" />
      <Pill label="Rounded" color="success" rounded />
      <Pill
        label="Deletable"
        color="success"
        onDelete={() => alert('Delete clicked')}
      />
    </div>
  ),
};
