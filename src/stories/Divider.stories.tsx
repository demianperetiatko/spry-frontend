import type { Meta, StoryObj } from '@storybook/react-vite';
import Divider from '../components/Divider/Divider';

const meta: Meta<typeof Divider> = {
  title: 'Components/Divider',
  component: Divider,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Divider>;

export const Default: Story = {
  render: () => (
    <div style={{ width: '100%', padding: '20px' }}>
      <p>Content above the divider</p>
      <Divider />
      <p>Content below the divider</p>
    </div>
  ),
};

export const InCard: Story = {
  render: () => (
    <div
      style={{
        background: '#fff',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        padding: '20px',
        width: '300px',
      }}
    >
      <h3 style={{ margin: '0 0 12px' }}>Card Title</h3>
      <Divider />
      <p style={{ margin: '12px 0 0' }}>
        Card content goes here with some description text.
      </p>
    </div>
  ),
};

export const MultipleItems: Story = {
  render: () => (
    <div style={{ width: '300px' }}>
      {['Item 1', 'Item 2', 'Item 3', 'Item 4'].map((item, index, arr) => (
        <div key={item}>
          <div style={{ padding: '12px 0' }}>{item}</div>
          {index < arr.length - 1 && <Divider />}
        </div>
      ))}
    </div>
  ),
};
