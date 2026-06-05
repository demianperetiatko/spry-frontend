import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import ImageEdit from '../components/features/ImageEdit/ImageEdit';

const meta: Meta<typeof ImageEdit> = {
  title: 'Components/Features/ImageEdit',
  component: ImageEdit,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: {
    onPhotoChange: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof ImageEdit>;

export const Default: Story = {
  args: {
    photoPreview: '',
    name: 'John Doe',
  },
};

export const WithPhoto: Story = {
  args: {
    photoPreview: 'https://i.pravatar.cc/120?img=3',
    name: 'John Doe',
  },
};

export const WithoutName: Story = {
  args: {
    photoPreview: '',
    name: '',
  },
};

export const WithInitial: Story = {
  args: {
    photoPreview: '',
    name: 'Alice Brown',
  },
};
