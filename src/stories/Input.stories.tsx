import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import Input from '../components/forms/Input/Input';

const meta: Meta<typeof Input> = {
  title: 'Components/Forms/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['medium', 'large'],
    },
    iconPosition: {
      control: 'select',
      options: ['left', 'right'],
    },
    isError: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
  },
  args: {
    onChange: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: {
    placeholder: 'Enter text...',
    size: 'medium',
  },
};

export const WithValue: Story = {
  args: {
    value: 'Hello World',
    placeholder: 'Enter text...',
    size: 'medium',
  },
};

export const Large: Story = {
  args: {
    placeholder: 'Large input...',
    size: 'large',
  },
};

export const WithIconLeft: Story = {
  args: {
    placeholder: 'Search...',
    icon: 'RiSearchLine',
    iconPosition: 'left',
    size: 'medium',
  },
};

export const WithIconRight: Story = {
  args: {
    placeholder: 'Enter email...',
    icon: 'RiMailLine',
    iconPosition: 'right',
    size: 'medium',
  },
};

export const WithPrefix: Story = {
  args: {
    placeholder: '0.00',
    prefix: '$',
    size: 'medium',
  },
};

export const WithError: Story = {
  args: {
    value: 'Invalid input',
    placeholder: 'Enter text...',
    isError: true,
    size: 'medium',
  },
};

export const Disabled: Story = {
  args: {
    value: 'Disabled input',
    placeholder: 'Enter text...',
    disabled: true,
    size: 'medium',
  },
};

export const AllVariants: Story = {
  render: () => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        width: '300px',
      }}
    >
      <Input placeholder="Default input" onChange={() => {}} />
      <Input placeholder="With icon" icon="RiSearchLine" onChange={() => {}} />
      <Input placeholder="With prefix" prefix="$" onChange={() => {}} />
      <Input placeholder="Large size" size="large" onChange={() => {}} />
      <Input placeholder="With error" isError onChange={() => {}} />
      <Input placeholder="Disabled" disabled onChange={() => {}} />
    </div>
  ),
};
