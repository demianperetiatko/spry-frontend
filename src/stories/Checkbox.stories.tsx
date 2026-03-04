import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { useState } from 'react';
import Checkbox from '../components/forms/Checkbox/Checkbox';

const meta: Meta<typeof Checkbox> = {
  title: 'Components/Forms/Checkbox',
  component: Checkbox,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: 'boolean',
    },
  },
  args: {
    onChange: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Unchecked: Story = {
  args: {
    label: 'Accept terms and conditions',
    value: false,
  },
};

export const Checked: Story = {
  args: {
    label: 'I agree to the privacy policy',
    value: true,
  },
};

export const WithoutLabel: Story = {
  args: {
    value: false,
  },
};

export const Interactive: Story = {
  render: function Render() {
    const [checked, setChecked] = useState(false);
    return (
      <Checkbox
        label="Click to toggle"
        value={checked}
        onChange={(e) => setChecked(e.target.checked)}
      />
    );
  },
};

export const MultipleCheckboxes: Story = {
  render: function Render() {
    const [values, setValues] = useState({
      option1: false,
      option2: true,
      option3: false,
    });
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <Checkbox
          label="Option 1"
          value={values.option1}
          onChange={(e) => setValues({ ...values, option1: e.target.checked })}
        />
        <Checkbox
          label="Option 2"
          value={values.option2}
          onChange={(e) => setValues({ ...values, option2: e.target.checked })}
        />
        <Checkbox
          label="Option 3"
          value={values.option3}
          onChange={(e) => setValues({ ...values, option3: e.target.checked })}
        />
      </div>
    );
  },
};
