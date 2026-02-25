import type { Meta, StoryObj } from '@storybook/react-vite';
import Icon from '../components/forms/Icon';

const meta: Meta<typeof Icon> = {
  title: 'Components/Forms/Icon',
  component: Icon,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: { type: 'number', min: 12, max: 48 },
    },
    color: {
      control: 'color',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Icon>;

export const Default: Story = {
  args: {
    name: 'RiHomeLine',
    size: 24,
  },
};

export const WithColor: Story = {
  args: {
    name: 'RiHeartFill',
    size: 24,
    color: '#cf1322',
  },
};

export const SmallSize: Story = {
  args: {
    name: 'RiSettingsLine',
    size: 16,
  },
};

export const LargeSize: Story = {
  args: {
    name: 'RiUserLine',
    size: 48,
  },
};

export const CommonIcons: Story = {
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(6, 1fr)',
        gap: '24px',
      }}
    >
      {[
        'RiHomeLine',
        'RiUserLine',
        'RiSettingsLine',
        'RiSearchLine',
        'RiAddLine',
        'RiCloseLine',
        'RiCheckLine',
        'RiEditLine',
        'RiDeleteBinLine',
        'RiMailLine',
        'RiNotificationLine',
        'RiCalendarLine',
        'RiArrowLeftLine',
        'RiArrowRightLine',
        'RiArrowUpLine',
        'RiArrowDownLine',
        'RiMoreLine',
        'RiMenuLine',
      ].map((iconName) => (
        <div key={iconName} style={{ textAlign: 'center' }}>
          <Icon name={iconName} size={24} />
          <div
            style={{
              fontSize: '10px',
              color: '#737373',
              marginTop: '4px',
              wordBreak: 'break-all',
            }}
          >
            {iconName.replace('Ri', '').replace('Line', '')}
          </div>
        </div>
      ))}
    </div>
  ),
};

export const FilledIcons: Story = {
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(6, 1fr)',
        gap: '24px',
      }}
    >
      {[
        'RiHomeFill',
        'RiUserFill',
        'RiSettingsFill',
        'RiHeartFill',
        'RiStarFill',
        'RiBookmarkFill',
      ].map((iconName) => (
        <div key={iconName} style={{ textAlign: 'center' }}>
          <Icon name={iconName} size={24} color="#165dff" />
          <div style={{ fontSize: '10px', color: '#737373', marginTop: '4px' }}>
            {iconName.replace('Ri', '').replace('Fill', '')}
          </div>
        </div>
      ))}
    </div>
  ),
};

export const CustomIcons: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <Icon name="dollar-icon" size={24} />
        <div style={{ fontSize: '10px', color: '#737373', marginTop: '4px' }}>
          Dollar
        </div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Icon name="google-color" size={24} />
        <div style={{ fontSize: '10px', color: '#737373', marginTop: '4px' }}>
          Google
        </div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Icon name="facebook" size={24} />
        <div style={{ fontSize: '10px', color: '#737373', marginTop: '4px' }}>
          Facebook
        </div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Icon name="linkedin" size={24} />
        <div style={{ fontSize: '10px', color: '#737373', marginTop: '4px' }}>
          LinkedIn
        </div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Icon name="instagram" size={24} />
        <div style={{ fontSize: '10px', color: '#737373', marginTop: '4px' }}>
          Instagram
        </div>
      </div>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
      {[12, 16, 20, 24, 32, 48].map((size) => (
        <div key={size} style={{ textAlign: 'center' }}>
          <Icon name="RiStarFill" size={size} color="#f7ba1e" />
          <div style={{ fontSize: '10px', color: '#737373', marginTop: '4px' }}>
            {size}px
          </div>
        </div>
      ))}
    </div>
  ),
};
