import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import DatePicker from '../components/DatePicker/DatePicker';

const meta: Meta<typeof DatePicker> = {
  title: 'Components/DatePicker',
  component: DatePicker,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: {
    onApply: fn(),
    onCancel: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof DatePicker>;

export const Default: Story = {
  args: {
    initialStartDate: new Date(),
    initialEndDate: new Date(),
  },
};

export const WithDateRange: Story = {
  args: {
    initialStartDate: new Date(2025, 11, 1),
    initialEndDate: new Date(2025, 11, 15),
  },
};

export const CurrentMonth: Story = {
  args: {
    initialStartDate: new Date(2025, 11, 1),
    initialEndDate: new Date(2025, 11, 31),
  },
};

export const LastWeek: Story = {
  args: {
    initialStartDate: (() => {
      const date = new Date();
      date.setDate(date.getDate() - 7);
      return date;
    })(),
    initialEndDate: new Date(),
  },
};

export const SameDay: Story = {
  args: {
    initialStartDate: new Date(2025, 11, 25),
    initialEndDate: new Date(2025, 11, 25),
  },
};

