import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { useState } from 'react';
import RadioButtonGroup from '../components/forms/RadioButtonGroup/RadioButtonGroup';

const meta: Meta<typeof RadioButtonGroup> = {
  title: 'Components/Forms/RadioButtonGroup',
  component: RadioButtonGroup,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: {
    onChange: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof RadioButtonGroup>;

const basicOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
];

const planOptions = [
  { value: 'free', label: 'Free Plan' },
  { value: 'pro', label: 'Pro Plan' },
  { value: 'enterprise', label: 'Enterprise Plan' },
];

export const Default: Story = {
  args: {
    name: 'default-radio',
    options: basicOptions,
    value: 'option1',
  },
};

export const NoSelection: Story = {
  args: {
    name: 'unselected-radio',
    options: basicOptions,
  },
};

export const Interactive: Story = {
  render: function Render() {
    const [value, setValue] = useState('free');
    return (
      <div>
        <RadioButtonGroup
          name="plan-radio"
          options={planOptions}
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <div
          style={{
            marginTop: '16px',
            padding: '12px',
            background: '#f8f8f9',
            borderRadius: '4px',
          }}
        >
          Selected: {value}
        </div>
      </div>
    );
  },
};

export const WithDescriptions: Story = {
  render: function Render() {
    const [value, setValue] = useState('monthly');
    const options = [
      {
        value: 'monthly',
        label: 'Monthly',
        children: (
          <span
            style={{
              color: '#737373',
              fontSize: '12px',
              marginLeft: '24px',
              display: 'block',
            }}
          >
            $10/month, billed monthly
          </span>
        ),
      },
      {
        value: 'yearly',
        label: 'Yearly',
        children: (
          <span
            style={{
              color: '#737373',
              fontSize: '12px',
              marginLeft: '24px',
              display: 'block',
            }}
          >
            $96/year, save 20%
          </span>
        ),
      },
    ];
    return (
      <RadioButtonGroup
        name="billing-radio"
        options={options}
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    );
  },
};

export const FormExample: Story = {
  render: function Render() {
    const [shipping, setShipping] = useState('standard');
    const shippingOptions = [
      { value: 'standard', label: 'Standard Shipping (5-7 days)' },
      { value: 'express', label: 'Express Shipping (2-3 days)' },
      { value: 'overnight', label: 'Overnight Shipping (next day)' },
    ];
    return (
      <div style={{ width: '300px' }}>
        <h4 style={{ margin: '0 0 12px' }}>Shipping Method</h4>
        <RadioButtonGroup
          name="shipping-radio"
          options={shippingOptions}
          value={shipping}
          onChange={(e) => setShipping(e.target.value)}
        />
      </div>
    );
  },
};
