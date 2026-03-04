import type { Meta, StoryObj } from '@storybook/react';
import UserChip from '../components/features/UserChip/UserChip';

const meta = {
  title: 'Features/UserChip',
  component: UserChip,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    userName: { control: 'text' },
    userPic: { control: 'text' },
    email: { control: 'text' },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
  },
} satisfies Meta<typeof UserChip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    userName: 'John Doe',
    email: 'john.doe@example.com',
    userPic: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
    size: 'medium',
  },
};

export const WithoutImage: Story = {
  args: {
    userName: 'Alice Smith',
    email: 'alice.smith@example.com',
    size: 'medium',
  },
};

export const OnlyEmail: Story = {
  args: {
    email: 'anonymous@example.com',
    size: 'medium',
  },
};

export const Small: Story = {
  args: {
    userName: 'Bob Johnson',
    email: 'bob@example.com',
    size: 'small',
  },
};

export const Large: Story = {
  args: {
    userName: 'Jane Foster',
    email: 'jane@example.com',
    userPic: 'https://i.pravatar.cc/150?u=a042581f4e29026024d',
    size: 'large',
  },
};
