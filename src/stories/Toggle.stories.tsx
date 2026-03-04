import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { useState } from 'react';
import Toggle from '../components/forms/Toggle/Toggle';

const meta: Meta<typeof Toggle> = {
  title: 'Components/Forms/Toggle',
  component: Toggle,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    checked: {
      control: 'boolean',
    },
    direction: {
      control: 'select',
      options: ['left', 'right'],
    },
  },
  args: {
    onChange: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof Toggle>;

export const Off: Story = {
  args: {
    label: 'Enable notifications',
    checked: false,
  },
};

export const On: Story = {
  args: {
    label: 'Enable notifications',
    checked: true,
  },
};

export const LabelLeft: Story = {
  args: {
    label: 'Dark mode',
    checked: true,
    direction: 'left',
  },
};

export const Interactive: Story = {
  render: function Render() {
    const [checked, setChecked] = useState(false);
    return (
      <Toggle
        label="Click to toggle"
        checked={checked}
        onChange={(e) => setChecked(e.target.checked)}
      />
    );
  },
};

export const MultipleToggles: Story = {
  render: function Render() {
    const [settings, setSettings] = useState({
      notifications: true,
      darkMode: false,
      autoSave: true,
    });
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <Toggle
          label="Email notifications"
          checked={settings.notifications}
          onChange={(e) =>
            setSettings({ ...settings, notifications: e.target.checked })
          }
        />
        <Toggle
          label="Dark mode"
          checked={settings.darkMode}
          onChange={(e) =>
            setSettings({ ...settings, darkMode: e.target.checked })
          }
        />
        <Toggle
          label="Auto-save"
          checked={settings.autoSave}
          onChange={(e) =>
            setSettings({ ...settings, autoSave: e.target.checked })
          }
        />
      </div>
    );
  },
};
