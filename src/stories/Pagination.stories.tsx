import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { useState } from 'react';
import Pagination from '../components/Pagination/Pagination';

const meta: Meta<typeof Pagination> = {
  title: 'Components/Pagination',
  component: Pagination,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    isLoading: {
      control: 'boolean',
    },
    isDisabled: {
      control: 'boolean',
    },
    maxVisiblePages: {
      control: { type: 'number', min: 3, max: 10 },
    },
  },
  args: {
    onPageChange: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof Pagination>;

export const Default: Story = {
  args: {
    data: {
      count: 100,
      limit: 10,
      offset: 0,
      results: [],
    },
  },
};

export const MiddlePage: Story = {
  args: {
    data: {
      count: 100,
      limit: 10,
      offset: 40,
      results: [],
    },
  },
};

export const LastPage: Story = {
  args: {
    data: {
      count: 100,
      limit: 10,
      offset: 90,
      results: [],
    },
  },
};

export const FewPages: Story = {
  args: {
    data: {
      count: 30,
      limit: 10,
      offset: 0,
      results: [],
    },
  },
};

export const ManyPages: Story = {
  args: {
    data: {
      count: 500,
      limit: 10,
      offset: 0,
      results: [],
    },
  },
};

export const Loading: Story = {
  args: {
    data: {
      count: 100,
      limit: 10,
      offset: 0,
      results: [],
    },
    isLoading: true,
  },
};

export const Disabled: Story = {
  args: {
    data: {
      count: 100,
      limit: 10,
      offset: 0,
      results: [],
    },
    isDisabled: true,
  },
};

export const SinglePage: Story = {
  args: {
    data: {
      count: 5,
      limit: 10,
      offset: 0,
      results: [],
    },
  },
};

export const CustomMaxVisiblePages: Story = {
  args: {
    data: {
      count: 200,
      limit: 10,
      offset: 0,
      results: [],
    },
    maxVisiblePages: 5,
  },
};

export const Interactive: Story = {
  render: function Render() {
    const [offset, setOffset] = useState(0);
    const limit = 10;
    const totalCount = 100;

    return (
      <div>
        <div
          style={{
            marginBottom: '20px',
            padding: '16px',
            background: '#f8f8f9',
            borderRadius: '8px',
            textAlign: 'center',
          }}
        >
          <div style={{ color: '#737373', fontSize: '12px' }}>Current Page</div>
          <div style={{ fontSize: '24px', fontWeight: '600' }}>
            {Math.floor(offset / limit) + 1}
          </div>
          <div style={{ color: '#737373', fontSize: '12px' }}>
            Showing items {offset + 1} - {Math.min(offset + limit, totalCount)}{' '}
            of {totalCount}
          </div>
        </div>
        <Pagination
          data={{
            count: totalCount,
            limit,
            offset,
            results: [],
          }}
          onPageChange={(newOffset) => setOffset(newOffset)}
        />
      </div>
    );
  },
};

export const WithTable: Story = {
  render: function Render() {
    const [offset, setOffset] = useState(0);
    const limit = 5;
    const totalItems = 23;
    const items = Array.from({ length: totalItems }, (_, i) => ({
      id: i + 1,
      name: `Item ${i + 1}`,
    }));

    const currentItems = items.slice(offset, offset + limit);

    return (
      <div style={{ width: '400px' }}>
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            marginBottom: '16px',
          }}
        >
          <thead>
            <tr>
              <th
                style={{
                  textAlign: 'left',
                  padding: '8px',
                  borderBottom: '1px solid #e3e3e5',
                }}
              >
                ID
              </th>
              <th
                style={{
                  textAlign: 'left',
                  padding: '8px',
                  borderBottom: '1px solid #e3e3e5',
                }}
              >
                Name
              </th>
            </tr>
          </thead>
          <tbody>
            {currentItems.map((item) => (
              <tr key={item.id}>
                <td
                  style={{ padding: '8px', borderBottom: '1px solid #f0f0f2' }}
                >
                  {item.id}
                </td>
                <td
                  style={{ padding: '8px', borderBottom: '1px solid #f0f0f2' }}
                >
                  {item.name}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <Pagination
          data={{
            count: totalItems,
            limit,
            offset,
            results: [],
          }}
          onPageChange={(newOffset) => setOffset(newOffset)}
        />
      </div>
    );
  },
};
