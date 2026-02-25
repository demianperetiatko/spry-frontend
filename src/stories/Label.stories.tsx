import type { Meta, StoryObj } from '@storybook/react-vite';
import Label from '../components/forms/Label/Label';
import Input from '../components/forms/Input/Input';

const meta: Meta<typeof Label> = {
  title: 'Components/Forms/Label',
  component: Label,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['medium', 'large'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Label>;

export const Medium: Story = {
  args: {
    text: 'Email Address',
    size: 'medium',
  },
};

export const Large: Story = {
  args: {
    text: 'Email Address',
    size: 'large',
  },
};

export const WithInput: Story = {
  render: () => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        width: '300px',
      }}
    >
      <Label text="Email Address" htmlFor="email" />
      <Input id="email" placeholder="Enter your email" onChange={() => {}} />
    </div>
  ),
};

export const RequiredField: Story = {
  render: () => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        width: '300px',
      }}
    >
      <Label
        text={
          <>
            Full Name <span style={{ color: '#cf1322' }}>*</span>
          </>
        }
        htmlFor="name"
      />
      <Input id="name" placeholder="Enter your name" onChange={() => {}} />
    </div>
  ),
};

export const FormExample: Story = {
  render: () => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        width: '300px',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <Label text="First Name" htmlFor="firstName" />
        <Input id="firstName" placeholder="John" onChange={() => {}} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <Label text="Last Name" htmlFor="lastName" />
        <Input id="lastName" placeholder="Doe" onChange={() => {}} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <Label text="Email" htmlFor="formEmail" />
        <Input
          id="formEmail"
          placeholder="john@example.com"
          onChange={() => {}}
        />
      </div>
    </div>
  ),
};
