import React, { useEffect, useState } from 'react'
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  CreditCard,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  Crown,
  Wallet,
  PiggyBank,
  BarChart2,
  PieChart as PieChartIcon
} from 'lucide-react'
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  BarChart,
  Bar,
  Legend,
  RadialBarChart,
  RadialBar
} from 'recharts'
import { formatCurrency } from '../lib/utils'
import { useStripe } from '../hooks/useStripe'
import { getProductByPriceId } from '../stripe-config'

const monthlyData = [
  { month: 'Jan', income: 5000, expenses: 3200, savings: 1800 },
  { month: 'Feb', income: 5200, expenses: 3400, savings: 1800 },
  { month: 'Mar', income: 4800, expenses: 3100, savings: 1700 },
  { month: 'Apr', income: 5500, expenses: 3800, savings: 1700 },
  { month: 'May', income: 5300, expenses: 3600, savings: 1700 },
  { month: 'Jun', income: 5700, expenses: 4200, savings: 1500 },
]

const categoryData = [
  { name: 'Food & Dining', value: 1200, color: '#10b981' },
  { name: 'Transportation', value: 800, color: '#3b82f6' },
  { name: 'Shopping', value: 600, color: '#f59e0b' },
  { name: 'Entertainment', value: 400, color: '#ef4444' },
  { name: 'Bills & Utilities', value: 900, color: '#8b5cf6' },
  { name: 'Other', value: 300, color: '#6b7280' },
]

const spendingComparisonData = [
  { name: 'You', value: 4200 },
  { name: 'Average', value: 4800 },
]

const savingsData = [
  { name: 'Savings', value: 1500, fill: '#10b981' },
  { name: 'Remaining', value: 3500, fill: '#1e293b' },
]

const recentTransactions = [
  { id: 1, description: 'Starbucks Coffee', amount: -5.49, category: 'Food & Dining', date: '2024-01-15' },
  { id: 2, description: 'Salary Deposit', amount: 5000, category: 'Income', date: '2024-01-15' },
  { id: 3, description: 'Uber Ride', amount: -12.30, category: 'Transportation', date: '2024-01-14' },
  { id: 4, description: 'Amazon Purchase', amount: -89.99, category: 'Shopping', date: '2024-01-14' },
  { id: 5, description: 'Netflix Subscription', amount: -15.99, category: 'Entertainment', date: '2024-01-13' },
]

export default function Dashboard() {
  const { getSubscription } = useStripe()
  const [subscription, setSubscription] = useState<any>(null)
  const [loadingSubscription, setLoadingSubscription] = useState(true)

  const totalBalance = 12450.75
  const monthlyIncome = 5700
  const monthlyExpenses = 4200
  const savingsRate = ((monthlyIncome - monthlyExpenses) / monthlyIncome * 100).toFixed(1)

  useEffect(() => {
    const fetchSubscription = async () => {
      try {
        const sub = await getSubscription()
        setSubscription(sub)
      } catch (error) {
        console.error('Error fetching subscription:', error)
      } finally {
        setLoadingSubscription(false)
      }
    }

    fetchSubscription()
  }, [getSubscription])

  const currentPlan = subscription?.price_id ? getProductByPriceId(subscription.price_id) : null

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Financial Dashboard</h1>
          <p className="text-muted">Welcome back! Here's your financial overview.</p>
        </div>
        <div className="flex items-center space-x-3">
          {!loadingSubscription && currentPlan && (
            <div className="flex items-center space-x-2 bg-primary-500/10 text-primary-500 px-3 py-2 rounded-lg">
              <Crown className="h-4 w-4" />
              <span className="text-sm font-medium">{currentPlan.name} Plan</span>
            </div>
          )}
          <button className="btn-primary inline-flex items-center">
            <Plus className="h-4 w-4 mr-2" />
            Add Transaction
          </button>
        </div>
      </div>

      {/* Subscription Status */}
      {!loadingSubscription && !subscription && (
        <div className="bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border border-blue-500/20 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-blue-400 mb-1">Unlock Premium Features</h3>
              <p className="text-sm text-muted">
                Upgrade to Pro for unlimited AI assistance, advanced analytics, and more!
              </p>
            </div>
            <button 
              onClick={() => window.location.href = '/pricing'}
              className="btn-primary"
            >
              Upgrade Now
            </button>
          </div>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card bg-gradient-to-br from-slate-800 to-slate-800/50 border border-slate-700/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-sm">Total Balance</p>
              <p className="text-2xl font-bold text-text">{formatCurrency(totalBalance)}</p>
            </div>
            <div className="h-12 w-12 bg-primary-500/10 rounded-lg flex items-center justify-center">
              <Wallet className="h-6 w-6 text-primary-500" />
            </div>
          </div>
          <div className="flex items-center mt-4 text-sm">
            <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
            <span className="text-green-500">+2.5%</span>
            <span className="text-muted ml-1">from last month</span>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-slate-800 to-slate-800/50 border border-slate-700/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-sm">Monthly Income</p>
              <p className="text-2xl font-bold text-text">{formatCurrency(monthlyIncome)}</p>
            </div>
            <div className="h-12 w-12 bg-green-500/10 rounded-lg flex items-center justify-center">
              <ArrowUpRight className="h-6 w-6 text-green-500" />
            </div>
          </div>
          <div className="flex items-center mt-4 text-sm">
            <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
            <span className="text-green-500">+8.2%</span>
            <span className="text-muted ml-1">from last month</span>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-slate-800 to-slate-800/50 border border-slate-700/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-sm">Monthly Expenses</p>
              <p className="text-2xl font-bold text-text">{formatCurrency(monthlyExpenses)}</p>
            </div>
            <div className="h-12 w-12 bg-red-500/10 rounded-lg flex items-center justify-center">
              <ArrowDownRight className="h-6 w-6 text-red-500" />
            </div>
          </div>
          <div className="flex items-center mt-4 text-sm">
            <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
            <span className="text-red-500">+12.1%</span>
            <span className="text-muted ml-1">from last month</span>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-slate-800 to-slate-800/50 border border-slate-700/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-sm">Savings Rate</p>
              <p className="text-2xl font-bold text-text">{savingsRate}%</p>
            </div>
            <div className="h-12 w-12 bg-blue-500/10 rounded-lg flex items-center justify-center">
              <PiggyBank className="h-6 w-6 text-blue-500" />
            </div>
          </div>
          <div className="flex items-center mt-4 text-sm">
            <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
            <span className="text-green-500">+3.1%</span>
            <span className="text-muted ml-1">from last month</span>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Income vs Expenses Chart */}
        <div className="card bg-gradient-to-br from-slate-800 to-slate-800/50 border border-slate-700/50">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <BarChart2 className="h-5 w-5 text-primary-500" />
              <h3 className="text-lg font-semibold text-text">Income vs Expenses</h3>
            </div>
            <select className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent">
              <option>Last 6 months</option>
              <option>Last year</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis 
                dataKey="month" 
                stroke="#64748b" 
                tick={{ fill: '#94a3b8' }}
              />
              <YAxis 
                stroke="#64748b" 
                tick={{ fill: '#94a3b8' }}
                tickFormatter={(value) => `$${value / 1000}k`}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1e293b', 
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: '#f1f5f9'
                }}
                formatter={(value) => [formatCurrency(value as number), 'Amount']}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="income" 
                stroke="#10b981" 
                strokeWidth={3}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
                name="Income"
              />
              <Line 
                type="monotone" 
                dataKey="expenses" 
                stroke="#ef4444" 
                strokeWidth={3}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
                name="Expenses"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Spending by Category */}
        <div className="card bg-gradient-to-br from-slate-800 to-slate-800/50 border border-slate-700/50">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <PieChartIcon className="h-5 w-5 text-primary-500" />
              <h3 className="text-lg font-semibold text-text">Spending by Category</h3>
            </div>
            <select className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent">
              <option>This month</option>
              <option>Last month</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={110}
                paddingAngle={2}
                dataKey="value"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1e293b', 
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: '#f1f5f9'
                }}
                formatter={(value) => [formatCurrency(value as number), 'Amount']}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Additional Visualizations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Spending Comparison */}
        <div className="card bg-gradient-to-br from-slate-800 to-slate-800/50 border border-slate-700/50">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-text">Spending Comparison</h3>
            <select className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent">
              <option>This month</option>
              <option>Last month</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={spendingComparisonData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis 
                dataKey="name" 
                stroke="#64748b" 
                tick={{ fill: '#94a3b8' }}
              />
              <YAxis 
                stroke="#64748b" 
                tick={{ fill: '#94a3b8' }}
                tickFormatter={(value) => `$${value / 1000}k`}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1e293b', 
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: '#f1f5f9'
                }}
                formatter={(value) => [formatCurrency(value as number), 'Amount']}
              />
              <Bar 
                dataKey="value" 
                fill="#8b5cf6" 
                radius={[4, 4, 0, 0]}
                barSize={60}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Savings Progress */}
        <div className="card bg-gradient-to-br from-slate-800 to-slate-800/50 border border-slate-700/50">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-text">Savings Progress</h3>
            <select className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent">
              <option>This month</option>
              <option>Last month</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <RadialBarChart 
              innerRadius="70%" 
              outerRadius="100%" 
              data={savingsData}
              startAngle={90}
              endAngle={-270}
            >
              <RadialBar
                label={{ fill: '#f8fafc', position: 'insideStart' }}
                background
                dataKey="value"
              />
              <Legend 
                iconSize={10}
                layout="vertical"
                verticalAlign="middle"
                align="right"
                wrapperStyle={{
                  paddingLeft: '20px'
                }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1e293b', 
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: '#f1f5f9'
                }}
                formatter={(value) => [formatCurrency(value as number), 'Amount']}
              />
            </RadialBarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="card bg-gradient-to-br from-slate-800 to-slate-800/50 border border-slate-700/50">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-text">Recent Transactions</h3>
          <button className="text-primary-500 hover:text-primary-400 text-sm font-medium">
            View all
          </button>
        </div>
        <div className="space-y-4">
          {recentTransactions.map((transaction) => (
            <div key={transaction.id} className="flex items-center justify-between py-3 border-b border-slate-700 last:border-b-0 hover:bg-slate-800/50 px-2 rounded-lg transition-colors">
              <div className="flex items-center space-x-3">
                <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${
                  transaction.amount > 0 ? 'bg-green-500/10' : 'bg-red-500/10'
                }`}>
                  {transaction.amount > 0 ? (
                    <ArrowUpRight className="h-5 w-5 text-green-500" />
                  ) : (
                    <ArrowDownRight className="h-5 w-5 text-red-500" />
                  )}
                </div>
                <div>
                  <p className="font-medium text-text">{transaction.description}</p>
                  <p className="text-sm text-muted">{transaction.category} • {transaction.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-semibold ${
                  transaction.amount > 0 ? 'text-green-500' : 'text-text'
                }`}>
                  {transaction.amount > 0 ? '+' : ''}{formatCurrency(transaction.amount)}
                </p>
                <p className="text-xs text-muted">
                  {new Date(transaction.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}