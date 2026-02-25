import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { useState } from 'react';
import Tabs from '../components/navigation/Tabs/Tabs';

const meta: Meta<typeof Tabs> = {
  title: 'Components/Navigation/Tabs',
  component: Tabs,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Tabs>;

export const Default: Story = {
  args: {
    tabs: [
      { label: 'Overview', isActive: true },
      { label: 'Analytics', isActive: false },
      { label: 'Reports', isActive: false },
      { label: 'Settings', isActive: false },
    ],
  },
};

export const SecondActive: Story = {
  args: {
    tabs: [
      { label: 'Overview', isActive: false },
      { label: 'Analytics', isActive: true },
      { label: 'Reports', isActive: false },
      { label: 'Settings', isActive: false },
    ],
  },
};

export const TwoTabs: Story = {
  args: {
    tabs: [
      { label: 'Active', isActive: true },
      { label: 'Archived', isActive: false },
    ],
  },
};

export const ManyTabs: Story = {
  args: {
    tabs: [
      { label: 'Dashboard', isActive: true },
      { label: 'Projects', isActive: false },
      { label: 'Team', isActive: false },
      { label: 'Calendar', isActive: false },
      { label: 'Documents', isActive: false },
      { label: 'Reports', isActive: false },
    ],
  },
};

export const WithClickHandler: Story = {
  args: {
    tabs: [
      { label: 'Tab 1', isActive: true, onClick: fn() },
      { label: 'Tab 2', isActive: false, onClick: fn() },
      { label: 'Tab 3', isActive: false, onClick: fn() },
    ],
  },
};

export const Interactive: Story = {
  render: function Render() {
    const [activeTab, setActiveTab] = useState('overview');
    const tabsData = [
      { id: 'overview', label: 'Overview' },
      { id: 'analytics', label: 'Analytics' },
      { id: 'reports', label: 'Reports' },
      { id: 'settings', label: 'Settings' },
    ];

    return (
      <div>
        <Tabs
          tabs={tabsData.map((tab) => ({
            label: tab.label,
            isActive: activeTab === tab.id,
            onClick: () => setActiveTab(tab.id),
          }))}
        />
        <div
          style={{
            marginTop: '20px',
            padding: '20px',
            background: '#f8f8f9',
            borderRadius: '8px',
          }}
        >
          <h3 style={{ margin: '0 0 8px' }}>
            {tabsData.find((t) => t.id === activeTab)?.label}
          </h3>
          <p style={{ margin: 0, color: '#737373' }}>
            Content for {activeTab} tab goes here.
          </p>
        </div>
      </div>
    );
  },
};

export const InCard: Story = {
  render: () => (
    <div
      style={{
        background: '#fff',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        overflow: 'hidden',
      }}
    >
      <div style={{ borderBottom: '1px solid #e3e3e5' }}>
        <Tabs
          tabs={[
            { label: 'Details', isActive: true },
            { label: 'Activity', isActive: false },
            { label: 'Files', isActive: false },
          ]}
        />
      </div>
      <div style={{ padding: '20px' }}>
        <p style={{ margin: 0 }}>Tab content area</p>
      </div>
    </div>
  ),
};
