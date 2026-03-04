import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import Button from '../components/forms/Button/Button/Button';

const meta: Meta<typeof Button> = {
  title: 'Components/Forms/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'tertiary', 'dark'],
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    disabled: {
      control: 'boolean',
    },
    isLoading: {
      control: 'boolean',
    },
  },
  args: {
    onClick: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: {
    children: 'Primary Button',
    variant: 'primary',
    size: 'medium',
  },
};

export const Secondary: Story = {
  args: {
    children: 'Secondary Button',
    variant: 'secondary',
    size: 'medium',
  },
};

export const Tertiary: Story = {
  args: {
    children: 'Tertiary Button',
    variant: 'tertiary',
    size: 'medium',
  },
};

export const Dark: Story = {
  args: {
    children: 'Dark Button',
    variant: 'dark',
    size: 'medium',
  },
};

export const Small: Story = {
  args: {
    children: 'Small Button',
    variant: 'primary',
    size: 'small',
  },
};

export const Large: Story = {
  args: {
    children: 'Large Button',
    variant: 'primary',
    size: 'large',
  },
};

export const WithIcon: Story = {
  args: {
    children: 'Add Item',
    variant: 'primary',
    size: 'medium',
    icon: 'RiAddLine',
  },
};

export const IconOnly: Story = {
  args: {
    variant: 'primary',
    size: 'medium',
    icon: 'RiSettings3Line',
  },
};

export const Disabled: Story = {
  args: {
    children: 'Disabled Button',
    variant: 'primary',
    size: 'medium',
    disabled: true,
  },
};

export const Loading: Story = {
  args: {
    children: 'Submit',
    variant: 'primary',
    size: 'medium',
    isLoading: true,
    loadingText: 'Submitting...',
  },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
      <Button onClick={() => {}} variant="primary">
        Primary
      </Button>
      <Button onClick={() => {}} variant="secondary">
        Secondary
      </Button>
      <Button onClick={() => {}} variant="tertiary">
        Tertiary
      </Button>
      <Button onClick={() => {}} variant="dark">
        Dark
      </Button>
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
      <Button onClick={() => {}} size="small">
        Small
      </Button>
      <Button onClick={() => {}} size="medium">
        Medium
      </Button>
      <Button onClick={() => {}} size="large">
        Large
      </Button>
    </div>
  ),
};
