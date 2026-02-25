import type { Meta, StoryObj } from '@storybook/react-vite';
import Avatar from '../components/Avatar/Avatar';

const meta: Meta<typeof Avatar> = {
  title: 'Components/Avatar',
  component: Avatar,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    isRounded: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Avatar>;

export const WithImage: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=1',
    name: 'John Doe',
    size: 'large',
  },
};

export const WithInitials: Story = {
  args: {
    name: 'Jane Smith',
    size: 'large',
  },
};

export const NoNameOrImage: Story = {
  args: {
    size: 'large',
  },
};

export const Rounded: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=2',
    name: 'John Doe',
    size: 'large',
    isRounded: true,
  },
};

export const Small: Story = {
  args: {
    name: 'Jane Smith',
    size: 'small',
  },
};

export const Medium: Story = {
  args: {
    name: 'Jane Smith',
    size: 'medium',
  },
};

export const Large: Story = {
  args: {
    name: 'Jane Smith',
    size: 'large',
  },
};

export const WithCustomContent: Story = {
  args: {
    size: 'large',
    customContent: (
      <span style={{ color: '#165dff', fontSize: '24px' }}>★</span>
    ),
  },
};
