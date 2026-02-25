import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { toast } from 'react-toastify';
import ToastNotifications from '../components/ToastNotifications/ToastNotifications';
import { Button } from '../components/forms';

// A wrapper component to trigger toasts since ToastContainer only listens for events
const ToastDemo = (args: any) => {
  const notifyError = () => toast.error('This is an error message!');
  const notifySuccess = () =>
    toast.success('Operation completed successfully.');
  const notifyInfo = () => toast.info('Here is some information for you.');

  return (
    <div style={{ padding: '20px', display: 'flex', gap: '10px' }}>
      <ToastNotifications {...args} />
      <Button onClick={notifySuccess}>Show Success</Button>
      <Button onClick={notifyError} variant="dark">
        Show Error
      </Button>
      <Button onClick={notifyInfo} variant="secondary">
        Show Info
      </Button>
    </div>
  );
};

const meta = {
  title: 'Components/ToastNotifications',
  component: ToastDemo,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ToastDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = {
  args: {},
};
