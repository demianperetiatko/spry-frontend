import type { Meta, StoryObj } from '@storybook/react-vite';
import Tooltip from '../components/Tooltip/Tooltip';
import Button from '../components/forms/Button/Button/Button';

const meta: Meta<typeof Tooltip> = {
  title: 'Components/Tooltip',
  component: Tooltip,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    placement: {
      control: 'select',
      options: [
        'top',
        'bottom',
        'left',
        'right',
        'topLeft',
        'topRight',
        'bottomLeft',
        'bottomRight',
      ],
    },
    disabled: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Tooltip>;

export const Default: Story = {
  args: {
    overlay: 'This is a tooltip',
    children: <Button onClick={() => {}}>Hover me</Button>,
  },
};

export const TopPlacement: Story = {
  args: {
    overlay: 'Tooltip on top',
    placement: 'top',
    children: <Button onClick={() => {}}>Top</Button>,
  },
};

export const BottomPlacement: Story = {
  args: {
    overlay: 'Tooltip on bottom',
    placement: 'bottom',
    children: <Button onClick={() => {}}>Bottom</Button>,
  },
};

export const LeftPlacement: Story = {
  args: {
    overlay: 'Tooltip on left',
    placement: 'left',
    children: <Button onClick={() => {}}>Left</Button>,
  },
};

export const RightPlacement: Story = {
  args: {
    overlay: 'Tooltip on right',
    placement: 'right',
    children: <Button onClick={() => {}}>Right</Button>,
  },
};

export const Disabled: Story = {
  args: {
    overlay: 'This tooltip is disabled',
    disabled: true,
    children: <Button onClick={() => {}}>No tooltip</Button>,
  },
};

export const WithRichContent: Story = {
  args: {
    overlay: (
      <div>
        <strong>Rich Content</strong>
        <p style={{ margin: '4px 0 0' }}>
          Tooltips can contain any React content
        </p>
      </div>
    ),
    children: <Button onClick={() => {}}>Rich tooltip</Button>,
  },
};

export const OnText: Story = {
  args: {
    overlay: 'Additional information about this text',
    children: (
      <span style={{ textDecoration: 'underline dotted', cursor: 'help' }}>
        Hover over this text
      </span>
    ),
  },
};

export const AllPlacements: Story = {
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '40px',
        padding: '60px',
      }}
    >
      <div />
      <Tooltip overlay="Top" placement="top">
        <Button onClick={() => {}}>Top</Button>
      </Tooltip>
      <div />
      <Tooltip overlay="Left" placement="left">
        <Button onClick={() => {}}>Left</Button>
      </Tooltip>
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <span style={{ color: '#737373' }}>Hover buttons</span>
      </div>
      <Tooltip overlay="Right" placement="right">
        <Button onClick={() => {}}>Right</Button>
      </Tooltip>
      <div />
      <Tooltip overlay="Bottom" placement="bottom">
        <Button onClick={() => {}}>Bottom</Button>
      </Tooltip>
      <div />
    </div>
  ),
};
