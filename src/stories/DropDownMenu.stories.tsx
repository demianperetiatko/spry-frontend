import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { useState } from 'react';
import DropDownMenu from '../components/forms/DropDownMenu/DropDownMenu';

const meta: Meta<typeof DropDownMenu> = {
  title: 'Components/Forms/DropDownMenu',
  component: DropDownMenu,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    align: {
      control: 'select',
      options: ['left', 'right'],
    },
    direction: {
      control: 'select',
      options: ['up', 'down'],
    },
  },
  args: {
    onSelect: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof DropDownMenu>;

const basicOptions = [
  { value: 'edit', label: 'Edit' },
  { value: 'duplicate', label: 'Duplicate' },
  { value: 'delete', label: 'Delete' },
];

const optionsWithIcons = [
  { value: 'edit', label: 'Edit', icon: 'RiEditLine' },
  { value: 'duplicate', label: 'Duplicate', icon: 'RiFileCopyLine' },
  { value: 'delete', label: 'Delete', icon: 'RiDeleteBinLine' },
];

const groupedOptions = [
  [
    { value: 'edit', label: 'Edit' },
    { value: 'duplicate', label: 'Duplicate' },
  ],
  [
    { value: 'archive', label: 'Archive' },
    { value: 'delete', label: 'Delete' },
  ],
];

export const Default: Story = {
  args: {
    options: basicOptions,
  },
};

export const WithIcons: Story = {
  args: {
    options: optionsWithIcons,
  },
};

export const Grouped: Story = {
  args: {
    options: groupedOptions,
  },
};

export const Small: Story = {
  args: {
    options: basicOptions,
    size: 'small',
  },
};

export const Large: Story = {
  args: {
    options: basicOptions,
    size: 'large',
  },
};

export const AlignLeft: Story = {
  args: {
    options: basicOptions,
    align: 'left',
  },
};

export const DirectionUp: Story = {
  args: {
    options: basicOptions,
    direction: 'up',
  },
  decorators: [
    (Story) => (
      <div style={{ marginTop: '200px' }}>
        <Story />
      </div>
    ),
  ],
};

export const WithSelectedValue: Story = {
  args: {
    options: basicOptions,
    value: 'edit',
  },
};

export const NoOptions: Story = {
  args: {
    options: [],
    noOptionsMessage: 'No actions available',
  },
};

export const Interactive: Story = {
  render: function Render() {
    const [selectedValue, setSelectedValue] = useState<string | number>('');
    return (
      <div>
        <DropDownMenu
          options={basicOptions}
          value={selectedValue}
          onSelect={(value) => {
            setSelectedValue(value);
            console.log('Selected:', value);
          }}
        />
        {selectedValue && (
          <div
            style={{
              marginTop: '16px',
              padding: '12px',
              background: '#f8f8f9',
              borderRadius: '4px',
            }}
          >
            Last selected: {selectedValue}
          </div>
        )}
      </div>
    );
  },
};
