import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import TransparentButton from '../components/TransparentButton/TransparentButton';
import Icon from '../components/forms/Icon';

const meta: Meta<typeof TransparentButton> = {
  title: 'Components/TransparentButton',
  component: TransparentButton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: {
    onClick: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof TransparentButton>;

export const Default: Story = {
  args: {
    children: 'Click me',
  },
};

export const WithIcon: Story = {
  args: {
    children: <Icon name="RiCloseLine" size={20} />,
  },
};

export const WithTextAndIcon: Story = {
  args: {
    children: (
      <>
        <Icon name="RiAddLine" size={16} />
        <span style={{ marginLeft: '4px' }}>Add Item</span>
      </>
    ),
  },
};

export const AsCloseButton: Story = {
  render: () => (
    <div
      style={{
        position: 'relative',
        background: '#f8f8f9',
        padding: '40px',
        borderRadius: '8px',
        width: '200px',
      }}
    >
      <TransparentButton
        onClick={fn()}
        style={{ position: 'absolute', top: '8px', right: '8px' }}
      >
        <Icon name="RiCloseLine" size={20} />
      </TransparentButton>
      <p style={{ margin: 0 }}>Card content</p>
    </div>
  ),
};

export const AsIconButton: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '8px' }}>
      <TransparentButton onClick={fn()}>
        <Icon name="RiEditLine" size={18} />
      </TransparentButton>
      <TransparentButton onClick={fn()}>
        <Icon name="RiDeleteBinLine" size={18} />
      </TransparentButton>
      <TransparentButton onClick={fn()}>
        <Icon name="RiMoreLine" size={18} />
      </TransparentButton>
    </div>
  ),
};

export const Disabled: Story = {
  args: {
    children: 'Disabled',
    disabled: true,
  },
};
