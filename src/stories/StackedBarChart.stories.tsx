import type { Meta, StoryObj } from '@storybook/react-vite';
import StackedBarChart from '../components/forms/StackedBarChart/StackedBarChart';

const meta: Meta<typeof StackedBarChart> = {
  title: 'Components/Forms/StackedBarChart',
  component: StackedBarChart,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof StackedBarChart>;

const weeklyData = [
  { week: 'Week 1', revenue: 4000, expenses: 2400 },
  { week: 'Week 2', revenue: 3000, expenses: 1398 },
  { week: 'Week 3', revenue: 2000, expenses: 1800 },
  { week: 'Week 4', revenue: 2780, expenses: 1908 },
  { week: 'Week 5', revenue: 1890, expenses: 2800 },
  { week: 'Week 6', revenue: 2390, expenses: 2500 },
];

const monthlyData = [
  { month: 'Jan', sales: 4000, returns: 400 },
  { month: 'Feb', sales: 3500, returns: 300 },
  { month: 'Mar', sales: 5000, returns: 450 },
  { month: 'Apr', sales: 4200, returns: 380 },
  { month: 'May', sales: 5500, returns: 500 },
  { month: 'Jun', sales: 6000, returns: 520 },
  { month: 'Jul', sales: 5800, returns: 480 },
  { month: 'Aug', sales: 6200, returns: 550 },
  { month: 'Sep', sales: 5400, returns: 440 },
  { month: 'Oct', sales: 5900, returns: 510 },
  { month: 'Nov', sales: 6500, returns: 580 },
  { month: 'Dec', sales: 7000, returns: 620 },
];

const categoryData = [
  { category: 'Electronics', online: 1200, store: 800, wholesale: 400 },
  { category: 'Clothing', online: 900, store: 1100, wholesale: 300 },
  { category: 'Food', online: 400, store: 1400, wholesale: 600 },
  { category: 'Books', online: 800, store: 300, wholesale: 200 },
  { category: 'Sports', online: 600, store: 700, wholesale: 350 },
];

export const Default: Story = {
  args: {
    title: 'Weekly Revenue vs Expenses',
    data: weeklyData,
    xAxisKey: 'week',
    bars: [
      { dataKey: 'revenue', fill: '#165dff' },
      { dataKey: 'expenses', fill: '#14c9c9' },
    ],
  },
};

export const MonthlySales: Story = {
  args: {
    title: 'Monthly Sales & Returns',
    data: monthlyData,
    xAxisKey: 'month',
    bars: [
      { dataKey: 'sales', fill: '#165dff' },
      { dataKey: 'returns', fill: '#f7ba1e' },
    ],
  },
};

export const ThreeBars: Story = {
  args: {
    title: 'Sales by Category & Channel',
    data: categoryData,
    xAxisKey: 'category',
    bars: [
      { dataKey: 'online', fill: '#165dff' },
      { dataKey: 'store', fill: '#14c9c9' },
      { dataKey: 'wholesale', fill: '#f7ba1e' },
    ],
  },
};

export const WithActiveLabel: Story = {
  args: {
    title: 'Weekly Performance',
    data: weeklyData,
    xAxisKey: 'week',
    bars: [
      { dataKey: 'revenue', fill: '#165dff' },
      { dataKey: 'expenses', fill: '#14c9c9' },
    ],
    activeXAxisLabel: 'Week 4',
  },
};

export const WithRichTitle: Story = {
  args: {
    title: (
      <div>
        <span style={{ fontWeight: 600 }}>Q4 2025</span>
        <span style={{ color: '#737373', marginLeft: '8px', fontSize: '14px' }}>
          Revenue Overview
        </span>
      </div>
    ),
    data: weeklyData,
    xAxisKey: 'week',
    bars: [
      { dataKey: 'revenue', fill: '#52c41a' },
      { dataKey: 'expenses', fill: '#cf1322' },
    ],
  },
};
