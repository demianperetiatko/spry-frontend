import type { Meta, StoryObj } from '@storybook/react-vite';
import FieldWrapper from '../components/forms/FieldWrapper/FieldWrapper';
import Input from '../components/forms/Input/Input';
import Select from '../components/forms/Select/Select';

const meta: Meta<typeof FieldWrapper> = {
  title: 'Components/Forms/FieldWrapper',
  component: FieldWrapper,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof FieldWrapper>;

export const WithInput: Story = {
  render: () => (
    <div style={{ width: '300px' }}>
      <FieldWrapper>
        <Input placeholder="Enter your email" onChange={() => {}} />
      </FieldWrapper>
    </div>
  ),
};

export const WithSelect: Story = {
  render: () => (
    <div style={{ width: '300px' }}>
      <FieldWrapper>
        <Select
          options={[
            { value: 'option1', label: 'Option 1' },
            { value: 'option2', label: 'Option 2' },
          ]}
          placeholder="Select an option"
          onChange={() => {}}
        />
      </FieldWrapper>
    </div>
  ),
};

export const FormLayout: Story = {
  render: () => (
    <div
      style={{
        width: '300px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
      }}
    >
      <FieldWrapper>
        <Input placeholder="First Name" onChange={() => {}} />
      </FieldWrapper>
      <FieldWrapper>
        <Input placeholder="Last Name" onChange={() => {}} />
      </FieldWrapper>
      <FieldWrapper>
        <Input placeholder="Email" type="email" onChange={() => {}} />
      </FieldWrapper>
      <FieldWrapper>
        <Select
          options={[
            { value: 'admin', label: 'Admin' },
            { value: 'editor', label: 'Editor' },
            { value: 'viewer', label: 'Viewer' },
          ]}
          placeholder="Select role"
          onChange={() => {}}
        />
      </FieldWrapper>
    </div>
  ),
};
