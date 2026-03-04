import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { useState } from 'react';
import Select from '../components/forms/Select/Select';

const meta: Meta<typeof Select> = {
  title: 'Components/Forms/Select',
  component: Select,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    isError: {
      control: 'boolean',
    },
    isDisabled: {
      control: 'boolean',
    },
    isMulti: {
      control: 'boolean',
    },
    isClearable: {
      control: 'boolean',
    },
    menuAlign: {
      control: 'select',
      options: ['left', 'right'],
    },
  },
  args: {
    onChange: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof Select>;

const basicOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
];

const countryOptions = [
  { value: 'us', label: 'United States' },
  { value: 'uk', label: 'United Kingdom' },
  { value: 'ca', label: 'Canada' },
  { value: 'au', label: 'Australia' },
  { value: 'de', label: 'Germany' },
  { value: 'fr', label: 'France' },
];

export const Default: Story = {
  args: {
    options: basicOptions,
    placeholder: 'Select an option...',
  },
  decorators: [
    (Story) => (
      <div style={{ width: '300px' }}>
        <Story />
      </div>
    ),
  ],
};

export const WithValue: Story = {
  args: {
    options: basicOptions,
    value: { value: 'option2', label: 'Option 2' },
    placeholder: 'Select an option...',
  },
  decorators: [
    (Story) => (
      <div style={{ width: '300px' }}>
        <Story />
      </div>
    ),
  ],
};

export const Clearable: Story = {
  args: {
    options: basicOptions,
    value: { value: 'option1', label: 'Option 1' },
    isClearable: true,
    placeholder: 'Select an option...',
  },
  decorators: [
    (Story) => (
      <div style={{ width: '300px' }}>
        <Story />
      </div>
    ),
  ],
};

export const WithError: Story = {
  args: {
    options: basicOptions,
    isError: true,
    placeholder: 'Select an option...',
  },
  decorators: [
    (Story) => (
      <div style={{ width: '300px' }}>
        <Story />
      </div>
    ),
  ],
};

export const Disabled: Story = {
  args: {
    options: basicOptions,
    isDisabled: true,
    placeholder: 'Select an option...',
  },
  decorators: [
    (Story) => (
      <div style={{ width: '300px' }}>
        <Story />
      </div>
    ),
  ],
};

export const Searchable: Story = {
  args: {
    options: countryOptions,
    isSearchable: true,
    placeholder: 'Search countries...',
  },
  decorators: [
    (Story) => (
      <div style={{ width: '300px' }}>
        <Story />
      </div>
    ),
  ],
};

export const MultiSelect: Story = {
  args: {
    options: basicOptions,
    isMulti: true,
    placeholder: 'Select multiple options...',
  },
  decorators: [
    (Story) => (
      <div style={{ width: '300px' }}>
        <Story />
      </div>
    ),
  ],
};

export const Interactive: Story = {
  render: function Render() {
    const [value, setValue] = useState<{ value: string; label: string } | null>(
      null,
    );
    return (
      <div style={{ width: '300px' }}>
        <Select
          options={countryOptions}
          value={value}
          onChange={(newValue) =>
            setValue(newValue as { value: string; label: string })
          }
          placeholder="Select a country..."
          isClearable
        />
        {value && (
          <div
            style={{
              marginTop: '16px',
              padding: '12px',
              background: '#f8f8f9',
              borderRadius: '4px',
            }}
          >
            Selected: {value.label}
          </div>
        )}
      </div>
    );
  },
};
