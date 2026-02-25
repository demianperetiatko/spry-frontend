import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { useState } from 'react';
import Dialog from '../components/Dialog/Dialog';
import Button from '../components/forms/Button/Button/Button';

const meta: Meta<typeof Dialog> = {
  title: 'Components/Dialog',
  component: Dialog,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    isOpen: {
      control: 'boolean',
    },
    width: {
      control: 'text',
    },
  },
  args: {
    onDismiss: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof Dialog>;

export const Default: Story = {
  args: {
    isOpen: true,
    title: 'Dialog Title',
    children: (
      <div style={{ padding: '16px' }}>
        <p>This is the dialog content. You can put any content here.</p>
      </div>
    ),
    width: '400px',
  },
};

export const WithActions: Story = {
  args: {
    isOpen: true,
    title: 'Confirm Action',
    children: (
      <div style={{ padding: '16px' }}>
        <p>Are you sure you want to proceed with this action?</p>
      </div>
    ),
    dialogActions: (
      <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
        <Button onClick={fn()} variant="secondary">
          Cancel
        </Button>
        <Button onClick={fn()} variant="primary">
          Confirm
        </Button>
      </div>
    ),
    width: '400px',
  },
};

export const WideDialog: Story = {
  args: {
    isOpen: true,
    title: 'Wide Dialog',
    children: (
      <div style={{ padding: '16px' }}>
        <p>This is a wider dialog for more complex content.</p>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '16px',
            marginTop: '16px',
          }}
        >
          <div
            style={{
              padding: '16px',
              background: '#f0f0f2',
              borderRadius: '8px',
            }}
          >
            Column 1
          </div>
          <div
            style={{
              padding: '16px',
              background: '#f0f0f2',
              borderRadius: '8px',
            }}
          >
            Column 2
          </div>
        </div>
      </div>
    ),
    width: '600px',
  },
};

export const LongContent: Story = {
  args: {
    isOpen: true,
    title: 'Terms and Conditions',
    children: (
      <div style={{ padding: '16px' }}>
        {Array.from({ length: 10 }).map((_, i) => (
          <p key={i}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>
        ))}
      </div>
    ),
    dialogActions: (
      <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
        <Button onClick={fn()} variant="secondary">
          Decline
        </Button>
        <Button onClick={fn()} variant="primary">
          Accept
        </Button>
      </div>
    ),
    width: '500px',
    contentBorderBottom: true,
  },
};

export const Interactive: Story = {
  render: function Render() {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <div style={{ padding: '40px' }}>
        <Button onClick={() => setIsOpen(true)} variant="primary">
          Open Dialog
        </Button>
        <Dialog
          isOpen={isOpen}
          title="Interactive Dialog"
          onDismiss={() => setIsOpen(false)}
          width="400px"
          dialogActions={
            <div
              style={{
                display: 'flex',
                gap: '8px',
                justifyContent: 'flex-end',
              }}
            >
              <Button onClick={() => setIsOpen(false)} variant="secondary">
                Cancel
              </Button>
              <Button onClick={() => setIsOpen(false)} variant="primary">
                Save
              </Button>
            </div>
          }
        >
          <div style={{ padding: '16px' }}>
            <p>Click the buttons below or press Escape to close this dialog.</p>
          </div>
        </Dialog>
      </div>
    );
  },
};
