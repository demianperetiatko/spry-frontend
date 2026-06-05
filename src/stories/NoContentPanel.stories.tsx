import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import NoContentPanel from '../components/features/NoContentPanel/NoContentPanel';

const meta: Meta<typeof NoContentPanel> = {
  title: 'Components/Features/NoContentPanel',
  component: NoContentPanel,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: {
    action: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof NoContentPanel>;

export const Default: Story = {
  args: {
    title: 'No data yet',
    subtitle: 'Start by adding your first item.',
    buttonTitle: 'Add item',
  },
};

export const WithoutButton: Story = {
  args: {
    title: 'Nothing to show',
    subtitle: 'There are no items matching your filters.',
  },
};

export const WithoutSubtitle: Story = {
  args: {
    title: 'No members yet',
    buttonTitle: 'Invite members',
  },
};

export const LongText: Story = {
  args: {
    title: 'No analytics data available for the selected period',
    subtitle:
      'Try changing the date range or check back later once more data has been collected.',
    buttonTitle: 'Change period',
  },
};
