import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { DataTable, Column } from '../components/DataTable/DataTable';
import Pill from '../components/Pill/Pill';
import Avatar from '../components/Avatar/Avatar';

const meta: Meta<typeof DataTable> = {
  title: 'Components/DataTable',
  component: DataTable,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    isLoading: {
      control: 'boolean',
    },
    border: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof DataTable>;

type UserData = {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive' | 'pending';
  avatar?: string;
};

const sampleData: UserData[] = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    role: 'Admin',
    status: 'active',
    avatar: 'https://i.pravatar.cc/40?img=1',
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@example.com',
    role: 'Editor',
    status: 'active',
    avatar: 'https://i.pravatar.cc/40?img=2',
  },
  {
    id: 3,
    name: 'Bob Johnson',
    email: 'bob@example.com',
    role: 'Viewer',
    status: 'inactive',
  },
  {
    id: 4,
    name: 'Alice Brown',
    email: 'alice@example.com',
    role: 'Editor',
    status: 'pending',
    avatar: 'https://i.pravatar.cc/40?img=4',
  },
  {
    id: 5,
    name: 'Charlie Wilson',
    email: 'charlie@example.com',
    role: 'Viewer',
    status: 'active',
  },
];

const basicColumns: Column<UserData>[] = [
  { key: 'name', header: 'Name', sortable: true },
  { key: 'email', header: 'Email' },
  { key: 'role', header: 'Role', sortable: true },
  { key: 'status', header: 'Status' },
];

const columnsWithRender: Column<UserData>[] = [
  {
    key: 'name',
    header: 'User',
    sortable: true,
    render: (_, item) => (
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Avatar src={item.avatar} name={item.name} size="small" />
        <span>{item.name}</span>
      </div>
    ),
  },
  { key: 'email', header: 'Email' },
  { key: 'role', header: 'Role', sortable: true, align: 'center' },
  {
    key: 'status',
    header: 'Status',
    align: 'center',
    render: (value) => {
      const colorMap = {
        active: 'success' as const,
        inactive: 'error' as const,
        pending: 'info' as const,
      };
      return (
        <Pill
          label={String(value)}
          color={colorMap[value as keyof typeof colorMap]}
        />
      );
    },
  },
];

export const Default: Story = {
  args: {
    data: sampleData,
    columns: basicColumns,
  },
};

export const WithCustomRendering: Story = {
  args: {
    data: sampleData,
    columns: columnsWithRender,
  },
};

export const Loading: Story = {
  args: {
    data: sampleData,
    columns: basicColumns,
    isLoading: true,
  },
};

export const EmptyData: Story = {
  args: {
    data: [],
    columns: basicColumns,
    noDataMessage: 'No users found',
  },
};

export const NoBorder: Story = {
  args: {
    data: sampleData,
    columns: basicColumns,
    border: false,
  },
};

export const ClickableRows: Story = {
  args: {
    data: sampleData,
    columns: basicColumns,
    onRowClick: fn(),
  },
};

export const WithDefaultSort: Story = {
  args: {
    data: sampleData,
    columns: basicColumns,
    defaultSortConfig: {
      key: 'name',
      direction: 'asc',
    },
  },
};

type ProductData = {
  id: number;
  product: string;
  category: string;
  price: number;
  stock: number;
  sales: number;
};

const productData: ProductData[] = [
  {
    id: 1,
    product: 'Laptop Pro',
    category: 'Electronics',
    price: 1299,
    stock: 45,
    sales: 234,
  },
  {
    id: 2,
    product: 'Wireless Mouse',
    category: 'Accessories',
    price: 49,
    stock: 120,
    sales: 567,
  },
  {
    id: 3,
    product: 'USB-C Cable',
    category: 'Accessories',
    price: 19,
    stock: 300,
    sales: 1234,
  },
  {
    id: 4,
    product: 'Monitor 27"',
    category: 'Electronics',
    price: 399,
    stock: 23,
    sales: 89,
  },
  {
    id: 5,
    product: 'Keyboard',
    category: 'Accessories',
    price: 129,
    stock: 67,
    sales: 345,
  },
];

const productColumns: Column<ProductData>[] = [
  { key: 'product', header: 'Product', sortable: true },
  { key: 'category', header: 'Category' },
  {
    key: 'price',
    header: 'Price',
    sortable: true,
    align: 'right',
    render: (value) => `$${value}`,
  },
  { key: 'stock', header: 'Stock', sortable: true, align: 'right' },
  { key: 'sales', header: 'Sales', sortable: true, align: 'right' },
];

export const ProductTable: Story = {
  args: {
    data: productData,
    columns: productColumns,
  },
};

export const CustomNoDataMessage: Story = {
  args: {
    data: [],
    columns: basicColumns,
    noDataMessage: (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <div style={{ fontSize: '48px', marginBottom: '16px' }}>📭</div>
        <div style={{ fontSize: '16px', fontWeight: '500' }}>
          No data available
        </div>
        <div style={{ color: '#737373', marginTop: '4px' }}>
          Try adjusting your filters
        </div>
      </div>
    ),
  },
};
