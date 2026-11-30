import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { TrendingUp, Users, Coins, Activity, DollarSign, Zap } from 'lucide-react';

interface AnalyticsData {
  totalSupply: string;
  totalHolders: number;
  totalTransactions: number;
  marketCap: string;
  volume24h: string;
  priceChange: number;
  burnRate: number;
  distributionData: Array<{ name: string; value: number; color: string }>;
  transactionHistory: Array<{ date: string; transactions: number; volume: number }>;
  topHolders: Array<{ address: string; balance: string; percentage: number }>;
}

const Analytics: React.FC = () => {
  const [timeframe, setTimeframe] = useState<'7d' | '30d' | '90d'>('30d');


  const dayCount = Number.parseInt(timeframe, 10);
  const analyticsData: AnalyticsData = {
      totalSupply: '1,000,000',
      totalHolders: 1234,
      totalTransactions: 5678,
      marketCap: '$2,345,678',
      volume24h: '$123,456',
      priceChange: 5.67,
      burnRate: 2.3,
      distributionData: [
        { name: 'Treasury', value: 30, color: '#145C4B' },
        { name: 'Community', value: 40, color: '#357A9B' },
        { name: 'Team', value: 15, color: '#85A58D' },
        { name: 'Liquidity', value: 10, color: '#C28B4C' },
        { name: 'Burned', value: 5, color: '#A3585F' }
      ],
      transactionHistory: Array.from({ length: dayCount }, (_, i) => ({
        date: new Date(Date.now() - (dayCount - 1 - i) * 24 * 60 * 60 * 1000).toLocaleDateString(),
        transactions: 50 + ((90 - dayCount + i) * 37 % 100),
        volume: 5000 + ((90 - dayCount + i) * 7919 % 10000)
      })),
      topHolders: [
        { address: '0x1234...5678', balance: '50,000', percentage: 5.0 },
        { address: '0x2345...6789', balance: '35,000', percentage: 3.5 },
        { address: '0x3456...7890', balance: '25,000', percentage: 2.5 },
        { address: '0x4567...8901', balance: '20,000', percentage: 2.0 },
        { address: '0x5678...9012', balance: '15,000', percentage: 1.5 }
      ]
    };



  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-white">Analytics Dashboard</h1>
          <p className="text-gray-400">Sample token metrics · date filters affect the history charts only</p>
        </div>
        <div className="flex space-x-2">
          {(['7d', '30d', '90d'] as const).map((period) => (
            <button
              key={period}
              type="button"
              aria-pressed={timeframe === period}
              onClick={() => setTimeframe(period)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                timeframe === period
                  ? 'bg-purple-600 text-white'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-400">Market Cap (demo)</div>
            <DollarSign className="h-5 w-5 text-green-400" />
          </div>
          <div className="text-2xl font-bold text-white">{analyticsData.marketCap}</div>
          <div className={`text-sm ${analyticsData.priceChange >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {analyticsData.priceChange >= 0 ? '+' : ''}{analyticsData.priceChange}%
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-400">Total Supply</div>
            <Coins className="h-5 w-5 text-purple-400" />
          </div>
          <div className="text-2xl font-bold text-white">{analyticsData.totalSupply}</div>
          <div className="text-sm text-gray-400">CFT Tokens</div>
        </div>

        <div className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-400">Holders</div>
            <Users className="h-5 w-5 text-blue-400" />
          </div>
          <div className="text-2xl font-bold text-white">{analyticsData.totalHolders.toLocaleString()}</div>
          <div className="text-sm text-green-400">+12% this month</div>
        </div>

        <div className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-400">24h Volume</div>
            <Activity className="h-5 w-5 text-orange-400" />
          </div>
          <div className="text-2xl font-bold text-white">{analyticsData.volume24h}</div>
          <div className="text-sm text-orange-400">+8.3% vs yesterday</div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Illustrative transaction history */}
        <div className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6">
          <h3 className="text-xl font-semibold text-white mb-6">Transaction History</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={analyticsData.transactionHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#D6DFD7" />
              <XAxis dataKey="date" stroke="#50615D" fontSize={12} />
              <YAxis stroke="#50615D" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #D6DFD7',
                  borderRadius: '8px',
                  color: '#172C2B'
                }}
              />
              <Line
                type="monotone"
                dataKey="transactions"
                isAnimationActive={false}
                stroke="#145C4B"
                strokeWidth={2}
                dot={{ fill: '#145C4B', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Token Distribution */}
        <div className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6">
          <h3 className="text-xl font-semibold text-white mb-6">Token Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={analyticsData.distributionData}
                cx="50%"
                cy="50%"
                innerRadius="42%"
                outerRadius="76%"
                paddingAngle={5}
                dataKey="value"
                isAnimationActive={false}
              >
                {analyticsData.distributionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #D6DFD7',
                  borderRadius: '8px',
                  color: '#172C2B'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {analyticsData.distributionData.map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm text-gray-300">{item.name}: {item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Volume Chart */}
      <div className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-white mb-6">Illustrative trading volume</h3>
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={analyticsData.transactionHistory}>
            <CartesianGrid strokeDasharray="3 3" stroke="#D6DFD7" />
            <XAxis dataKey="date" stroke="#50615D" fontSize={12} />
            <YAxis stroke="#50615D" fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #D6DFD7',
                borderRadius: '8px',
                color: '#172C2B'
              }}
            />
            <Bar dataKey="volume" isAnimationActive={false} fill="#357A9B" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Top Holders */}
      <div className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-white mb-6">Top Token Holders</h3>
        <div className="space-y-4">
          {analyticsData.topHolders.map((holder, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {index + 1}
                </div>
                <div>
                  <div className="text-white font-mono">{holder.address}</div>
                  <div className="text-sm text-gray-400">{holder.percentage}% of total supply</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-white font-semibold">{holder.balance} CFT</div>
                <div className="text-sm text-gray-400">
                  ${(parseInt(holder.balance.replace(',', '')) * 1.23).toLocaleString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Zap className="h-6 w-6 text-yellow-400" />
            <h3 className="text-lg font-semibold text-white">Burn Rate</h3>
          </div>
          <div className="text-2xl font-bold text-white mb-2">{analyticsData.burnRate}%</div>
          <p className="text-sm text-gray-400">Monthly token burn rate</p>
        </div>

        <div className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6">
          <div className="flex items-center space-x-3 mb-4">
            <TrendingUp className="h-6 w-6 text-green-400" />
            <h3 className="text-lg font-semibold text-white">Growth Rate</h3>
          </div>
          <div className="text-2xl font-bold text-white mb-2">+15.3%</div>
          <p className="text-sm text-gray-400">Monthly holder growth</p>
        </div>

        <div className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Activity className="h-6 w-6 text-blue-400" />
            <h3 className="text-lg font-semibold text-white">Avg. Transaction</h3>
          </div>
          <div className="text-2xl font-bold text-white mb-2">$234</div>
          <p className="text-sm text-gray-400">Average transaction value</p>
        </div>
      </div>
    </div>
  );
};

export default Analytics;