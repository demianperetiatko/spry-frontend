import type { Meta, StoryObj } from '@storybook/react-vite';
import Loading from '../components/forms/Loading/Loading';

const meta: Meta<typeof Loading> = {
  title: 'Components/Forms/Loading',
  component: Loading,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    isLoading: {
      control: 'boolean',
    },
    overlay: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Loading>;

export const Default: Story = {
  args: {
    isLoading: true,
  },
};

export const NotLoading: Story = {
  args: {
    isLoading: false,
  },
};

export const WithOverlay: Story = {
  args: {
    isLoading: true,
    overlay: true,
  },
  parameters: {
    layout: 'fullscreen',
  },
};

export const InContainer: Story = {
  render: () => (
    <div
      style={{
        position: 'relative',
        width: '300px',
        height: '200px',
        background: '#f8f8f9',
        borderRadius: '8px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Loading isLoading={true} />
    </div>
  ),
};

export const OverlayOnContent: Story = {
  render: () => (
    <div
      style={{
        position: 'relative',
        width: '300px',
        height: '200px',
        background: '#fff',
        borderRadius: '8px',
        padding: '20px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      }}
    >
      <h3>Card Content</h3>
      <p>This content is being loaded...</p>
      <Loading isLoading={true} overlay />
    </div>
  ),
};
